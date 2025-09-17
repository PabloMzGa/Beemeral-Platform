import prisma from "@/app/_providers/PrismaClientProvider";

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
