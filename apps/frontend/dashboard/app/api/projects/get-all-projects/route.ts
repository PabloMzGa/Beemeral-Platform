import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../_modules/PrismaClientProvider";
import ValidateCurrentUserSession from "../../../_modules/ValidateCurrentUserSession";
import { User, BeemeralUser } from "@prisma/client";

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

    if (!validatedUser || !validatedUser.beemeralUser) {
      return NextResponse.json(
        { message: "Not signed in!", success: false },
        { status: 403 }
      );
    }
    const projects = await prisma.project.findMany({
      where: { users: { some: { id: validatedUser.beemeralUser.id } } },
    });

    //DEBUG
    if (projects.length === 0) {
      return NextResponse.json(
        { message: "No projects found!", success: true },
        { status: 200 }
      );
    }

    const preparedProjects = await prepareProjectInfo(projects);
    return NextResponse.json(
      { projects: preparedProjects, success: true },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error: ", error);
    return NextResponse.json(
      { message: "Invalid token!", success: false },
      { status: 500 }
    );
  }

  /**
   * Converts the IDs of projects from Bigint to string.
   * @param projects The array of projects.
   * @returns The array of projects with converted IDs.
   */
  async function prepareProjectInfo(projects: any[]): Promise<any[]> {
    const preparedProjects = [];

    for (const project of projects) {
      const creator = await prisma.beemeralUser.findUnique({
        where: { id: project.creatorId },
        select: {
          user: {
            select: { username: true }
          }
        },
      });

      const preparedProject = {
        ...project,
        creatorUsername: creator?.user.username || "Unknown",
      };

      preparedProjects.push(preparedProject);
    }
    return preparedProjects;
  }
}
