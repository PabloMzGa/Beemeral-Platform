import Hero from "./_components/HomeContent/Hero";
import Faq from "./_components/HomeContent/Faq";
import Sidekick from "./_components/HomeContent/Sidekick";
import LogoCarousel from "./_components/HomeContent/LogoCarousel";
import PricingTable from "./_components/HomeContent/PricingTable";
import News from "./_components/HomeContent/News";
import { redirect } from "next/navigation";
import authOptions from "./_utils/AuthOptions";
import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";



export default async function Home() {

  const session = (await getServerSession(authOptions)) as Session;

  if (
    session?.user?.role === Role.ACTIVE_USER ||
    session?.user?.role === Role.DUE_USER
  ) {
    console.log("User is active or due");
    redirect(process.env.NEXT_PUBLIC_LOGGED_IN_URL!);
  }

  return (
    <div id="Body-Container" className="body-container">
      <Hero />
      <Sidekick />
      <div style={{ marginTop: "80px" }}></div>
      <Faq />
      <div style={{ marginTop: "80px" }}></div>
      <PricingTable />
      <div style={{ marginTop: "80px" }}></div>
      <News />
    </div>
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
  };
  expires: string;
};

