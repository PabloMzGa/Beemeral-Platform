
import AuthOptions from "@/app/_utils/AuthOptions";

import { getServerSession } from "next-auth";
import SessionProvider from "@/app/_providers/SessionProvider";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(AuthOptions);

  return <SessionProvider session={session}>{children}</SessionProvider>;
}
