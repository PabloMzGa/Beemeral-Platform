import "./_HomeView.css";
import FeedCard from "@/app/_components/Elements/_FeedCard";
import { headers } from "next/headers";

interface CardInfo {
  title: string;
  text: string;
  img: string;
  linkText: string;
  link: string;
}

export default async function DefaultHomeView() {
  const url = process.env.NEXTAUTH_URL + "/api/users/get-current-user-info";
  
  let userInfo = {
    id: "",
    email: "",
    username: "",
    isNewUser: false,
    tier: "",
    storageUsed: BigInt(0),
    assetCount: 0,
    projectCount: 0,
  };
  /*
  console.log("Intentando obtener la info del usuario")
  try{
    const response = await fetch(url, {
      headers: headers(),
    });
    
    const responseJson = await response.json();
    
    console.log("Respuesta del servidor: ", responseJson);
    
    
    if (responseJson.success != false) {
      userInfo = {
        id: responseJson.user.id,
        email: responseJson.user.email,
        username: responseJson.user.username,
        isNewUser: responseJson.user.isNewUser,
        tier: responseJson.user.tier,
        storageUsed: BigInt(responseJson.user.storageUsed),
        assetCount: responseJson.numAssets,
        projectCount: responseJson.numCreatedProjects,
      };
    } 
  } catch (npor) {
    console.error("Error al obtener la info del usuario: ", error);
  }*/
    
  const welcomeCardInfo: CardInfo = {
    title: "Welcome to version " + process.env.NEXT_PUBLIC_APP_VERSION,
    text: "We are excited for you to be here :) Now you can help us by testing all the features and let us know your ideas and suggestions, as well as report problems.",
    img: "/img/pixelart/Tent.png",
    linkText: "Send Feedback",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSdoxdr-StF9u9RjZWUzU4GIcswvVaPLMnuFDBnXyKIz9mQxMA/viewform",
  };

  return (
    <div>
      
      <HomeNavbar>
        <div>{/*Div Vacío para reservar la columna izquierda*/}</div>
        <HomeNavBarButton text={"Welcome!"} />
      </HomeNavbar>
      <div
        style={{ paddingTop: "30px", paddingLeft: "15vw" }}
        className="grid-container-2col-2-1"
      >
        <div>
          <div className=" welcome-text">
            {"Hey, " + userInfo.username + "! Welcome Back 🖖"}
          </div>
          <div style={{ marginTop: "50px" }}>
            <FeedCard cardInfoProp={welcomeCardInfo} />
          </div>
        </div>
        <div>
          <div className="counter">
            <div>
              <h1>{userInfo.assetCount}</h1>
              <p>files uploaded</p>
            </div>
            <div>
              <h1>{userInfo.projectCount}</h1>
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
