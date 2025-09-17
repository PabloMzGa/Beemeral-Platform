"use client";
import "./_HomeView.css";
import { useUserInfo } from "@/app/_modules/UserInfoProvider";
import FeedCard from "@/app/_components/Elements/_FeedCard";
import { UserInfoType } from "@/app/_modules/UserInfoProvider";

import axios from "axios";

interface CardInfo {
  title: string;
  text: string;
  img: string;
  linkText: string;
  link: string;
}

export default function Home() {
  return (
    <div>
      <DefaultHomeView />
    </div>
  );
}

function DefaultHomeView() {
  const { userInfoState, setUserInfoState } = useUserInfo() as {
    userInfoState: UserInfoType;
    setUserInfoState: React.Dispatch<React.SetStateAction<UserInfoType>>;
  };

  const welcomeCardInfo: CardInfo = {
    title: "Welcome to version " + process.env.NEXT_PUBLIC_APP_VERSION,
    text: "We are excited for you to be here :) Now you can help us by testing all the features and let us know your ideas and suggestions, as well as report problems.",
    img: "/img/pixelart/Tent.png",
    linkText: "Send Feedback",
    link: "patata",
  };

  return (
    <div>
      <HomeNavbar>
        <div>{/*Div Vacío para reservar la columna izquierda*/}</div>
        <HomeNavBarButton text={"Welcome!"} />
      </HomeNavbar>
      <div style={{ paddingTop: "30px", paddingLeft: "15vw" }} className="grid-container-2col-2-1">
        <div>
          <div className=" welcome-text">
            {"Hey, " + userInfoState.username + "! Welcome Back 🖖"}
          </div>
          <div style={{ marginTop: "50px" }}>
            <FeedCard cardInfoProp={welcomeCardInfo} />
          </div>
        </div>
        <div>
          <div className="counter">
            <div>
              <h1>{userInfoState.assetCount}</h1>
              <p>files uploaded</p>
            </div>
            <div>
              <h1>{userInfoState.projectCount}</h1>
              <p>projects created</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeNavbar({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="home-navbar grid-container-3col-1-2-1">{children}</nav>
    </div>
  );
}

function HomeNavBarButton({ text }: { text: string }) {
  return <button className="home-navbar-button">{text}</button>;
}
