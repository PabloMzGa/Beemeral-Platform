
import { useUserInfo } from "@/app/_modules/UserInfoProvider";
import { Beechito } from "@/app/_components/Elements/SVG/Beechito";
import { NavColumnButtons } from "./NavColumn_ClientComponents";
import React from "react";

export default function NavColumn({

  children, // will be a page or nested layout
}: {

  children?: React.ReactNode;
}) {

  return (
    <div className="NavColumn">
      <div>
        <div className="NavColumn-Top">
          <div className="NavColumn-Logo-Container">
            <Beechito
              sizeMultiplier={1.1}
              color={"#000"}
              eyeColor={"#000"}
              blink={true}
            />
            <p>Beemeral</p>
          </div>
          {children}
        </div>
        <NavColumnButtons />
      </div>
      <div className="NavColumn-Bottom">
        <StorageBar />
        <p style={{ marginTop: "20px" }}>
          {process.env.NEXT_PUBLIC_APP_VERSION!}
        </p>
      </div>
    </div>
  );
}

function StorageBar() {
  const { userInfoState } = useUserInfo();
  let percentage = 0;
  let maxStorage;
  const storageUsedGb = Number(userInfoState.storageUsed) / 1024 ** 3;
  switch (userInfoState.tier) {
    case 1:
      maxStorage = Number(process.env.NEXT_PUBLIC_INDIE_MAX_STORAGE_GB);
      percentage = storageUsedGb / maxStorage;
      break;
    case 2:
      maxStorage = Number(process.env.NEXT_PUBLIC_PRO_MAX_STORAGE_GB);
      percentage = storageUsedGb / maxStorage;
      break;
    case 3:
      maxStorage = Number(process.env.NEXT_PUBLIC_ADVANCED_MAX_STORAGE_GB);
      percentage = storageUsedGb / maxStorage;
      break;
  }

  const barWidth = (percentage * 9).toString() + "vw";

  return (
    <div>
      <p style={{ marginBottom: "5px" }}>
        {Math.floor(storageUsedGb * 100) / 100} GB Of {maxStorage} GB Used
      </p>
      <div>
        <div className="NavColumn-Empty-Bar">
          {/*TODO: Asignar programáticamente el %. 9vw es el 100%*/}
          <div style={{ width: barWidth }} className="NavColumn-Full-Bar"></div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "10px",
          }}
        >
          <p>
            {userInfoState.tier == 1 && "Indie Plan"}
            {userInfoState.tier == 2 && "Pro Plan"}
            {userInfoState.tier == 3 && "Advanced Plan"}
          </p>
          {/*TODO: Que te lleve a algun lado*/}
          {/* 
          <button
            style={{
              border: "none",
              fontFamily: "Rubik",
              padding: "7px",
              borderRadius: "8px",
              display: "flex",
              gap: "5px",
            }}
          >
            <UpArrowSVG sizeMultiplier={2.5} color="#FFBB0E" />
            Upgrade Plan
          </button>
          */}
        </div>
      </div>
    </div>
  );
}

