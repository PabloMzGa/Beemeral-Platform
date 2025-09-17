import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { BeemeralUser as PrismaUser, Project, User  } from "@prisma/client";

type BeemeralUser = PrismaUser & {
  createdProjects: Project[];
};

export async function POST(request: NextRequest) {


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

    console.log(validatedUser)

    const requestBody = await request.json();
    const name = requestBody.name;
    const description = requestBody.description;

    if (validatedUser.beemeralUser.createdProjects.length > 0 && validatedUser.beemeralUser.tier == 1) {
      return NextResponse.json(
        {
          message:
            "You have reached the maximum number of projects for your tier!",
          success: false,
        },
        { status: 500 }
      );
    }

    // TODO: Add checks so project names don't repeat?
    const newProject = await prisma.project.create({
      data: {
        name: name,
        creator: {
          connect: { id: validatedUser.beemeralUser.id },
        },
        users: {
          connect: { id: validatedUser.beemeralUser.id },
        },
        description: description,
      },
    });

    return NextResponse.json(
      { message: "Project created!", success: true, project: newProject },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error: ", error);
    return NextResponse.json(
      { message: "Invalid token!", success: false },
      { status: 500 }
    );
  }
}


