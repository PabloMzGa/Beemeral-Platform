/**
 * Handles the GET request for retrieving asset information.
 * @param request The NextRequest object representing the incoming request.
 * @returns A Promise that resolves to a NextResponse object containing the asset information.
 */
import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { AssetType } from "@prisma/client";
import { BeemeralUser, User } from "@prisma/client";

/**
 * Handles the GET request for retrieving asset information.
 * @param request The NextRequest object representing the incoming request.
 * @returns A Promise that resolves to a NextResponse object containing the asset information.
 */
export async function GET(request: NextRequest) {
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

    // Recupera el id del asset de la query string de la url
    const searchParams = request.nextUrl.searchParams;
    // Decodifica el id del asset
    const assetId = decodeURIComponent(
      searchParams.get("id") as string
    ) as string;
    const assetType = decodeURIComponent(
      searchParams.get("type") as string
    ) as AssetType;

    let asset = null;
    switch (assetType) {
      case "THREE_D":
        asset = await prisma.asset.findFirst({
          where: {
            id: assetId,
            users: {
              some: {
                id: validatedUser.beemeralUser.id,
              },
            },
          },
          include: {
            assetInfo3d: true,
            projects: {
              select: {
                name: true,
                id: true,
              },
            },
          },
        });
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
        if (asset.assetInfo3d == null) {
          console.log("El asset no tiene información!");
          return NextResponse.json(
            {
              message: "Asset with id " + assetId + " doesn't have info",
              success: false,
            },
            { status: 500 }
          );
        }
        // LEGACY: This was done because assetInfo3d couldn't be sent directly due to using BigInt
        /*
          const asset_info = {
            id: asset?.id,
            name: asset?.name,
            asset_type: asset?.assetType,
            upload_date: asset?.uploadDate,
            update_date: asset?.updatedDate,
            extension: asset?.fileExtension,
            size: asset?.fileSize,
            projects: asset.projects,

            triangle_density_value: asset.assetInfo3d.triangleDensityValue,
            unoptimized_faces_count: asset.assetInfo3d.unoptimizedFacesCount,
            double_vertices_count: asset.assetInfo3d.doubleVerticesCount,
            vertex_density_value: asset.assetInfo3d.vertexDensityValue,
            ngon_count: asset.assetInfo3d.ngonCount,
            reversed_faces_count: asset.assetInfo3d.reversedFacesCount,
            vertex_count: asset.assetInfo3d.vertexCount,
            split_normals_count: asset.assetInfo3d.splitNormalsCount,
            uv_vertex_count: asset.assetInfo3d.uvVertexCount,
            size_magnitude: asset.assetInfo3d.sizeMagnitude,
            triangle_count: asset.assetInfo3d.triangleCount,
            face_count: asset.assetInfo3d.faceCount,
          };*/

        // If the asset exists, return the asset information
        return NextResponse.json(asset, { status: 200 });

      case "IMAGE":
        asset = await prisma.asset.findFirst({
          where: {
            id: assetId,
            users: {
              some: {
                id: validatedUser.beemeralUser.id,
              },
            },
          },
          include: {
            assetInfoImage: true,
            projects: {
              select: {
                name: true,
                id: true,
              },
            },
          },
        });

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

        if (asset.assetInfoImage == null) {
          console.log("El asset no tiene información!");
          return NextResponse.json(
            {
              message: "Asset with id " + assetId + " doesn't have info",
              success: false,
            },
            { status: 500 }
          );
        }
        return NextResponse.json(asset, { status: 200 });
        break;

      default:
        console.log("El tipo de asset no es válido");
        return NextResponse.json(
          {
            message: "Asset Type not valid",
            assetType: assetType,
            success: false,
          },
          { status: 500 }
        );
    }
  } catch (error: any) {
    console.log(error);
    return NextResponse.json(
      { message: "Not signed token", success: false },
      { status: 500 }
    );
  }
}
