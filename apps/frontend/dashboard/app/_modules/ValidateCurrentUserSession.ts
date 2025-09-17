import prisma from "./PrismaClientProvider";

import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import authOptions from "@/app/_utils/AuthOptions";

interface BeemeralSession extends Session {
  role: string;
}

export default async function ValidatecurrentUserSession() {
  const session = (await getServerSession(authOptions)) as BeemeralSession;

  if (session) {
    const user = await prisma.user.findFirst({
      where: { email: session.user?.email },
      include: {
        beemeralUser: {
          include: { createdProjects: true, },
        },
      },
    });
    return user;
  } else {
    return false;
  }
}

/*
interface Token {
  id: string;
  email: string;
  username: string;
  iat: number;
  exp: number;
}

export default async function ValidatecurrentUserSession(cookies: string, getUserBack: boolean = false) {
  const tokenCookie = getCookie(cookies, "token");

  try {
    const token = (await jwt.verify(
      tokenCookie,
      process.env.JWT_SECRET!,
    )) as Token;
    const user = await prisma.user.findFirstOrThrow({
      where: { id: Number(token.id) },
      include: { projects: true, createdProjects: true }
    });

    // Si la sesión del usuario es la misma que la del token, se recupera el asset de la base de datos
    if (user.sessionCookie == tokenCookie) {
      if (getUserBack) {
        return user
      }
      return true;
    } else {
      return false;
    }
  } catch (err) {
    console.log("Error: ", err);
    return false;
  }
}

export async function ValidateCookieWithUser(cookies: string, user: User) {
  const tokenCookie = getCookie(cookies, "token");

  try {
    const token = (await jwt.verify(
      tokenCookie,
      process.env.JWT_SECRET!,
    )) as Token;

    // Si la sesión del usuario es la misma que la del token, se recupera el asset de la base de datos
    if (user.sessionCookie == tokenCookie) {
      return true;
    }
  } catch (err) {
    console.log("Error: ", err);
    return false;
  }
}
*/
