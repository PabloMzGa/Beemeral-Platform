import prisma from "@/app/_modules/PrismaClientProvider";
import { AuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";

const getDomainWithoutSubdomain = (url: string | URL) => {
  const urlParts = new URL(url).hostname.split(".");

  return urlParts
    .slice(0)
    .slice(-(urlParts.length === 4 ? 3 : 2))
    .join(".");
};

const useSecureCookies = process.env.NEXTAUTH_URL!.startsWith('https://');
const cookiePrefix = useSecureCookies ? '__Secure-' : '';
const hostName = getDomainWithoutSubdomain(process.env.NEXTAUTH_URL!);

const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    /*
    CredentialsProvider({
      name: 'credentials',
      id: 'credentials',
      credentials: {}, // Add the missing 'credentials' property
      // We don't do anything because the user should have already been authenticated
      // if thats not the case, you should redirect the user to app #1
      async authorize(credentials, req) { return null; }
    }),*/
  ],

  callbacks: {
    async session({ session, user }) {
      /*
      console.log("Sesion session");
      console.log(session);
      console.log("Session user");
      console.log(user);*/
      session.user = user;
      return session;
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
        domain: hostName,
      },
    },
  },
} as AuthOptions;

export default authOptions;
