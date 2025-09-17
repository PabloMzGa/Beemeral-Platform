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
    const { id, username, tier, stripeCustomerId, storageUsed } =
      reqBody.userData;

    if (username) {
      const userExists = await prisma.user.findFirst({
        where: {
          username: username,
        },
      });

      if (userExists) {
        if (userExists.id == validatedUser.id) {
          return NextResponse.json(
            {
              message: "User hasn't updated username",
              success: true,
            },
            { status: 200 }
          );
        } else {
          return NextResponse.json(
            {
              message: "Username already exists",
              success: false,
              userExists: true,
            },
            { status: 200 }
          );
        }
      }
    }

    console.log("User data", reqBody.userData);

    await prisma.beemeralUser.update({
      where: {
        id: id,
      },
      data: {
        tier: tier || validatedUser.beemeralUser?.tier,
        stripeCustomerId:
          stripeCustomerId || validatedUser.beemeralUser?.stripeCustomerId,
        storageUsed: storageUsed || validatedUser.beemeralUser?.storageUsed,
        user: {
          update: {
            username: username || validatedUser.username,
          },
        },
      },
    });

    return NextResponse.json({ message: "User updated", success: true });
  } catch (error: any) {
    console.log(error);
    return NextResponse.json(
      { message: error.message, success: false },
      { status: 500 }
    );
  }
}
