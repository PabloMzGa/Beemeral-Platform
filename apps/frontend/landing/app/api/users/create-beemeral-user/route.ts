import { NextResponse, NextRequest } from "next/server";
import ValidateCurrentUserSession from "@/app/_utils/ValidateCurrentUserSession";
import prisma from "@/app/_providers/PrismaClientProvider";
import { User, BeemeralUser, Role } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    const validatedUser = (await ValidateCurrentUserSession()) as User & {
      beemeralUser?: BeemeralUser;
    };
    if (!validatedUser) {
      return NextResponse.json(
        { message: "Not signed in!", success: false },
        { status: 403 }
      );
    }

    const reqBody = await request.json();
    const username = reqBody.username;
    const user = reqBody.user;

    const userExists = await prisma.user.findFirst({
      where: {
        username: username,
      },
    });

    if (userExists) {
      return NextResponse.json(
        {
          message: "Username already exists",
          success: false,
          userExists: true,
        },
        { status: 200 }
      );
    }

    await prisma.beemeralUser.create({
      data: {
        tier: 0,
        user: {
          connect: {
            id: user,
          },
        },
      },
    });


    // Indicamos el rol para que podamos saberlo desde la sesión y saltar el introducir el username
    await prisma.user.update({
      where: {
        id: user,
      },
      data: {
        role: Role.NEW_USER_WITH_USERNAME,
        username: username,
      },
    });

    return NextResponse.json({ message: "User created", success: true });
  } catch (error: any) {
    console.log(error);
    return NextResponse.json(
      { message: error.message, success: false },
      { status: 500 }
    );
  }
}
