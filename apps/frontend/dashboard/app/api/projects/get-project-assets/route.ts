import { NextRequest, NextResponse } from "next/server";
import ValidateCurrentUserSession from "@/app/_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";
import prisma from "@/app/_modules/PrismaClientProvider";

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
    // Recupera el id del asset de la query string de la url
    const searchParams = request.nextUrl.searchParams;
    // Decodifica el id del asset
    const projectID = searchParams.get("projectID") || null;
    const skipIndex = searchParams.get("skipIndex") || null;

    if (projectID == null) {
      return NextResponse.json(
        { message: "Project with id not found!", success: false },
        { status: 200 }
      );
    }

    const assets = await prisma.asset.findMany({
      where: { projects: { some: { id: Number(projectID) } } },
      orderBy: { uploadDate: "desc" },
      skip: Number(skipIndex) || 0,
      take: 35, // We take 35 to ensure we can fill the screen with both 5 and 7 columns
      select: {
        id: true,
        name: true,
        uploader: { select: { user: { select: { username: true } } } },
        uploadDate: true,
        assetType: true,
      },
    });
    console.log(skipIndex, assets.length);
    const locale = request.headers.get("accept-language")?.split(",")[0];

    const assetObjects = assets.map((asset) => ({
      name: asset.name,
      author: asset.uploader.user.username,
      imgSrc:
        "https://" +
        process.env.NEXT_PUBLIC_AWS_BUCKET_NAME +
        ".s3.eu-south-2.amazonaws.com/" +
        asset.id +
        "_thumbnail.webp",
      uploadDate: new Date(asset.uploadDate).toLocaleDateString(locale, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
      assetId: asset.id,
      assetType: asset.assetType,
    }));

    return NextResponse.json(
      { assets: assetObjects, success: true },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error! " + error, success: false },
      { status: 500 }
    );
  }
}
