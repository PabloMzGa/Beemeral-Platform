import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { BeemeralUser, User } from "@prisma/client";

/**
 * Handles the GET request to delete an asset.
 * @param request - The NextRequest object representing the incoming request.
 * @returns A NextResponse object representing the response.
 */
export async function GET(request: NextRequest) {
  console.log("Intentando borrar asset...");
  // Recupera el id del asset de la query string de la url
  const searchParams = request.nextUrl.searchParams;
  const assetId = decodeURIComponent(
    searchParams.get("id") as string
  ) as string;

  // Verify that the token is valid and that the user's session matches the token
  try {
    const validatedUser = (await ValidateCurrentUserSession()) as User & {
      beemeralUser?: BeemeralUser;
    };
    // If the user's session matches the token, retrieve the asset from the database

    if (!validatedUser || !validatedUser.beemeralUser) {
      return NextResponse.json(
        { message: "Not signed in!", success: false },
        { status: 403 }
      );
    }

    const asset = await prisma.asset.findFirst({
      where: {
        id: assetId,
      },
      include: {
        users: true,
      },
    });

    // Si el asset no existe, se devuelve un error
    if (asset == null) {
      console.log("No se ha encontrado el asset!");
      return NextResponse.json(
        {
          message: "Asset with id " + assetId + " not found!",
          success: false,
        },
        { status: 500 }
      );
    }

    // Si el usuario no es el propietario del asset, se devuelve un error

    let userHasPermission = false;
    for (let user of asset.users) {
      if (user.id == validatedUser.beemeralUser.id) {
        userHasPermission = true;
      }
    }

    if (!userHasPermission) {
      console.log("El usuario no tiene permisos para acceder a este asset!");
      return NextResponse.json(
        {
          message: "User not authorized to access this asset!",
          success: false,
        },
        { status: 500 }
      );
    }
    // Si el usuario es el propietario del asset, se elimina el asset de la base de datos y del bucket de S3
    await deleteObject(
      process.env.NEXT_PUBLIC_AWS_BUCKET_NAME!,
      asset.id + "." + asset.fileExtension
    );

    // If the asset has an associated image, delete it too
    await deleteObject(
      process.env.NEXT_PUBLIC_AWS_BUCKET_NAME!,
      asset.id + "_thumbnail.webp"
    );

    await prisma.asset.delete({
      where: {
        id: assetId,
      },
      include: {
        assetInfo3d: true,
        assetInfoImage: true,
      },
    });

    switch (asset.assetType) {
      case "THREE_D":
        await prisma.assetInfo_3D.delete({
          where: {
            id: assetId,
          },
        });
        break;

      case "IMAGE":
        await prisma.assetInfo_Image.delete({
          where: {
            id: assetId,
          },
        });
        break;
    }

    return NextResponse.json(
      { message: "Asset deleted!", success: true },
      { status: 200 }
    );

  } catch (error: any) {
    console.log(error);
    return NextResponse.json(
      { message: "Not signed token", success: false },
      { status: 500 }
    );
  }
}

// Function that deletes an object from an S3 bucket
async function deleteObject(bucketName: string, objectKey: string) {
  const s3Client = new S3Client({
    region: "eu-south-2",
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });

  const command = new DeleteObjectCommand({
    Bucket: bucketName,
    Key: objectKey,
  });

  try {
    await s3Client.send(command);
    console.log(`Object with key ${objectKey} deleted successfully.`);
  } catch (error) {
    console.error(`Error deleting object: ${error}`);
  }
}
