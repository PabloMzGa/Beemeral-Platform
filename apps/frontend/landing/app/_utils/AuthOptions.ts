import Google from "next-auth/providers/google";
import Email from "next-auth/providers/email";
import prisma from "@/app/_providers/PrismaClientProvider";
import { AuthOptions } from "next-auth";
import sendVerificationRequest from "@/app/_utils/SendVerificationRequest";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { Provider, Role, Session } from "@prisma/client";

const getDomainWithoutSubdomain = (url: string | URL) => {
  const urlParts = new URL(url).hostname.split(".");

  return urlParts
    .slice(0)
    .slice(-(urlParts.length === 4 ? 3 : 2))
    .join(".");
};

const useSecureCookies = process.env.NEXTAUTH_URL!.startsWith("https://");
const cookiePrefix = useSecureCookies ? "__Secure-" : "";
const hostName = getDomainWithoutSubdomain(process.env.NEXTAUTH_URL!);

let provider : Provider

const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),

    Email({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT),
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },

      from: process.env.EMAIL_FROM,
      sendVerificationRequest,
    }),
  ],

  callbacks: {
    async session({ session, user }) {
      if (provider != Provider.NULL) {
        await prisma.user.update({
          where: {
            id: user.id,
          },
          data: {
            currentProvider: provider,
          },
        });
      }
      session.user = user;
      return session;
    },

    async signIn({ account}) {
      if (account) {
        switch (account.provider) {
          case "google":
            provider = Provider.GOOGLE;
            break;
          case "email":
            provider = Provider.EMAIL;
            break;
        }
      }
      return true;
    },
  },
  cookies: {
    sessionToken: {
      name: `${cookiePrefix}next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: useSecureCookies,
        domain: hostName == "localhost" ? hostName : "." + hostName, // add a . in front so that subdomains are included
      },
    },
  },
} as AuthOptions;

export default authOptions;

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null | undefined;
      email: string | null | undefined;
      image?: string | null | undefined;
      id: string | null | undefined;
    };
    provider?: string;
  }
}
