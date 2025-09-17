import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";
import Sidebar from "./_components/Sidebar/Sidebar";
import NavBar from "./_components/NavBar/NavBar";
import { getServerSession } from "next-auth";
import authOptions from "./_utils/AuthOptions";
import { Provider, Role } from "@prisma/client";

import Footer from "./_components/Footer/Footer";
import "@mantine/core/styles.css";
import SessionProvider from "@/app/_providers/SessionProvider";
import { ColorSchemeScript, MantineProvider } from "@mantine/core";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Beemeral",
  description:
    "A simple, fast, and secure way to manage your creative workflows.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = (await getServerSession(authOptions)) as Session;
  let username = "";
  if (session && session.user.role === Role.NEW_USER_WITH_USERNAME) {
    username = session.user.username ?? "";
  }

  return (
    <html lang="en">
      <head>
        {" "}
        <ColorSchemeScript />
      </head>

      <body className={inter.className}>
        <MantineProvider>
          <SessionProvider>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "3fr 1fr",
                height: "100%",
              }}
            >
              <div>
                <div style={{ position: "sticky", top: "0px", zIndex: "999" }}>
                  <NavBar />
                </div>
                {children}
                <Footer />
              </div>

              <Sidebar username={username} serverSession={session} />
            </div>
          </SessionProvider>
        </MantineProvider>
      </body>
    </html>
  );
}

type Session = {
  user: {
    id?: string;
    name?: string;
    email?: string;
    emailVerified?: Date;
    image?: string;
    role: Role;
    currentProvider: Provider; // Add the 'currentProvider' property
    username?: string;
  };
  expires: string;
};
