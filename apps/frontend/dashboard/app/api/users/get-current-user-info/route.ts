import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";


export async function GET(request: NextRequest) {
  try {
    // 🔧 BYPASS TEMPORAL PARA DESARROLLO
    const bypassAuth = process.env.BYPASS_AUTH === 'true';

    if (bypassAuth) {
      console.log("🔧 BYPASS_AUTH: Retornando usuario fake para desarrollo");
      return NextResponse.json({
        user: {
          id: 'fake-user-id',
          email: 'test@test.com',
          username: 'testuser',
          isNewUser: false,
          tier: 1,
          storageUsed: '0',
        },
        numAssets: 0,
        numCreatedProjects: 0,
        success: true
      });
    }

    const validatedUser = await ValidateCurrentUserSession() as User & {
      beemeralUser?: BeemeralUser;
    };

    if (!validatedUser || !validatedUser.beemeralUser) {
      console.log("Not signed in!")
      return NextResponse.json(
        { message: "Not signed in!", success: false },
        { status: 403 }
      );
    }

    const user = await prisma.beemeralUser.findFirst({
      where: { id: validatedUser.beemeralUser.id },
      include: {
        assets: true,
        createdProjects: true,
        user: { select: { username: true } },
      },
    });

    if (user == null) {
      return NextResponse.json(
        { message: "User not found!", success: false },
        { status: 200 }
      );
    }

    let userStringfied = {
      id: user.id,
      email: validatedUser.email,
      username: user.user.username,
      tier: user.tier,
      stripeCustomerId: user.stripeCustomerId,
      storageUsed: user.storageUsed.toString(),
    };

    return NextResponse.json(
      {
        user: userStringfied,
        success: true,
        numAssets: user.assets.length,
        numCreatedProjects: user.createdProjects.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error: ", error);
    return NextResponse.json(
      { message: "Error!", success: false },
      { status: 500 }
    );
  }
}
