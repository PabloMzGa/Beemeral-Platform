import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";
import { VALID_LOADERS } from "next/dist/shared/lib/image-config";

export async function GET(request: NextRequest) {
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

    const searchParams = request.nextUrl.searchParams;
    const projectId = Number(searchParams.get("id") as string) as number;
    const project = await prisma.project.findUnique({
      where: {
        id: projectId,
      },
      include: {
        users: true, // replace 'user' with the name of the relation field in your Prisma schema
        assets: {
          orderBy: {
            uploadDate: "desc",
          },
          take: 5,
          select: {
            id: true,
            name: true,
            uploader: { select: { user: { select: { username: true } } } },
            uploadDate: true,
            assetType: true,
          },
        },
      },
    });

    const assetCount = await prisma.project.findMany({
      where: {
        id: projectId,
      },
      select: {
        _count: {
          select: { assets: true },
        },
      },
    });

    console.log(assetCount[0]._count.assets);

    if (project != null) {
      if (project?.users.find((user) => user.id === validatedUser.beemeralUser?.id)) {
        const projectInfo = {
          id: project.id,
          name: project.name,
          description: project.description,
          assetCount: assetCount[0]._count.assets,
          assets: project.assets.map((asset) => ({
            assetId: asset.id,
            name: asset.name,
            uploadDate: asset.uploadDate,
            author: asset.uploader.user.username,
            imgSrc:
              "https://" +
              process.env.NEXT_PUBLIC_AWS_BUCKET_NAME +
              ".s3.eu-south-2.amazonaws.com/" +
              asset.id +
              "_thumbnail.webp",
            assetType: asset.assetType,
          })),
        };

        return NextResponse.json(
          { message: "Project found!", success: true, project: projectInfo },
          { status: 200 }
        );
      } else {
        return NextResponse.json(
          {
            message: "You don't have permission for this project!",
            success: false,
          },
          { status: 401 }
        );
      }
    } else {
      return NextResponse.json(
        { message: "Project not found!", success: false },
        { status: 404 }
      );
    }
  } catch (error) {
    console.log("Error: ", error);
    return NextResponse.json(
      { message: "Invalid token!", success: false },
      { status: 500 }
    );
  }
}
