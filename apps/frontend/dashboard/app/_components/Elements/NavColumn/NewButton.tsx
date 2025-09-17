"use client";

import { MeshFile } from "@/app/_components/Elements/SVG/FileIcons";
import {
  FlagSVG,
  GreenCrossSVG,
  FolderSVG,
  LayersSVG,
  FileSVG,
} from "@/app/_components/Elements/SVG/Icons";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function NewButton({
  setShowUploadWindow,
  showUploadWindow,
}: {
  setShowUploadWindow: any;
  showUploadWindow: boolean;
}) {
  const currentUrl = usePathname();
  const router = useRouter();
  const [newDropDownActive, setNewDropDownActive] = useState(false);

  //TODO: Creo que esto no está bien

  function handleCreateNewProject() {
    if (currentUrl != "/") {
      router.push("/");
    }
  }
  return (
    <div style={{ minHeight: "190px" }}>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", justifyContent: "center", marginTop: "50px" }}>
        <button
          className="NavColumn-New-Button"
          onClick={() => setNewDropDownActive(!newDropDownActive)}
        >
          <GreenCrossSVG sizeMultiplier={1} color="#00B282" />
          <p>New</p>
        </button>
        {newDropDownActive ? (
          <div className="NavColumn-New-Button-Drop-Down">
            <button onClick={() => setShowUploadWindow(!showUploadWindow)}>
              <MeshFile sizeMultiplier={1.5} color="#FFF" />
              <p>Upload File</p>
            </button>
            <button onClick={() => handleCreateNewProject()}>
              <FolderSVG sizeMultiplier={1.2} color="#FFF" />
              <p>Create New Project</p>
            </button>
            {/* 
            <button>
              <LayersSVG sizeMultiplier={1.2} color="#FFF" />
              <p>Create New Collection</p>
            </button>
            */}
          </div>
        ) : null}
      </div>
    </div>
  );
}
