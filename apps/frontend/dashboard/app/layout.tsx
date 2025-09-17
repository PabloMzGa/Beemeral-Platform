import type { Metadata } from "next";
import Head from "next/head";
import { Inter } from "next/font/google";
import "./globals.css";
import { getServerSession } from "next-auth";
import authOptions from "./_utils/AuthOptions";
import { Session } from "next-auth";

import NavBar from "@/app/_components/Elements/_NavBar";
import MainLayout from "./MainLayout";

import { redirect } from "next/navigation";
import { Role } from "@prisma/client";

import '@mantine/core/styles.css';
import { ColorSchemeScript, MantineProvider } from '@mantine/core';


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Beemeral",
  description: "A simple way of managing your creative assets",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  // 🔧 BYPASS TEMPORAL PARA DESARROLLO
  const bypassAuth = process.env.BYPASS_AUTH === 'true';

  let session = (await getServerSession(authOptions)) as Session & {
    user: { role: string; username?: string };
  };

  console.log("session");
  console.log(session);

  // If bypass is enabled, create fake session
  if (bypassAuth && (!session || !session.user)) {
    console.log("🔧 BYPASS_AUTH: Creating fake session for development");
    session = {
      user: {
        role: 'ACTIVE_USER',
        username: 'testuser',
        email: 'test@test.com'
      }
    } as Session & { user: { role: string; username?: string } };
  }

  if (!session || !session.user || session.user.role == Role.GONE_USER || session.user.role == Role.GRACE_USER ||
    session.user.role == Role.NEW_USER || session.user.role == Role.NEW_USER_WITH_USERNAME) {
    console.log("no session");
    redirect(process.env.FORBIDDEN_REDIRECT!);
  }


  return (
    <html lang="en">
      <Head>
        <ColorSchemeScript />
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; font-src 'self';"
        />
      </Head>
      <body className={inter.className}>
        <MantineProvider>
          <MainLayout NavBar={<NavBar />}>{children}    </MainLayout>
        </MantineProvider>
      </body>
    </html>
  );
}
