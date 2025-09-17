import prisma from "./PrismaClientProvider";
import { Session, User } from "@prisma/client";

//TODO: HAcerlo por sobrecarga de funciones
export async function ValidateUserSessionToken(
  sessionCookie: string,
) {

  console.log("sessionCookie", sessionCookie);
  const session = await prisma.session.findUnique({
    where: {
      sessionToken: sessionCookie,
    },
    include: {
      user: {
        include: {
          beemeralUser: true
        }
      },
    },
  }) as Session & {user: User};

  if (session) {
    return session.user;
  } else {
    return null;
  }
}
