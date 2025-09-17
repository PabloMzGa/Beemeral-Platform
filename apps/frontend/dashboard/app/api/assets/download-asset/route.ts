import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { BeemeralUser, User } from "@prisma/client";

interface Token {
  id: string;
  email: string;
  username: string;
  iat: number;
  exp: number;
}

/**
 * Handles the GET request for downloading an asset.
 * @param request The NextRequest object representing the incoming request.
 * @returns A NextResponse object with the appropriate JSON response.
 */

export async function GET(request: NextRequest) {
  // Verify that the token is valid and that the user's session matches the token
  try {
    const validatedUser = (await ValidateCurrentUserSession()) as User & {
      beemeralUser?: BeemeralUser;
    };

    if (!validatedUser || !validatedUser.beemeralUser) {
      return NextResponse.json(
        { message: "Not signed in!", success: false },
        { status: 403 }
      );
    }

    console.log("Intentando descargar asset...");

    // Recupera el id del asset de la query string de la url
    const searchParams = request.nextUrl.searchParams;
    // Decodifica el id del asset
    const assetId = decodeURIComponent(
      searchParams.get("id") as string
    ) as string;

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

    // Si el usuario no tiene permisos para descargar el asset, se devuelve un error
    if (asset.users[0].id != validatedUser.beemeralUser.id) {
      console.log("El usuario no tiene permisos para descargar este asset!");
      return NextResponse.json(
        {
          message: "User not authorized to download this asset!",
          success: false,
        },
        { status: 500 }
      );
    }

    // Crear el cliente de S3
    const s3Client = new S3Client({
      region: "eu-south-2",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    // Crear el comando para obtener el objeto de S3
    const command = new GetObjectCommand({
      Bucket: process.env.NEXT_PUBLIC_AWS_BUCKET_NAME!,
      Key: asset.id + "." + asset.fileExtension,
    });
    const signedUrl = await getSignedUrl(s3Client, command, {
      expiresIn: 300,
    }); //Expira en 300 segundos = 5 minutos
    return NextResponse.json(
      {
        message: "OK",
        url: signedUrl,
        assetName: asset.name,
        assetExtension: asset.fileExtension,
      },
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
