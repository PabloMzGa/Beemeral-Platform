import React from "react";
import "./_FileCard.css";
import { AssetType } from "@prisma/client";
import { getFileColor, getFileIcon } from "@/app/_modules/FileTypeHelper";
import { useState, useEffect } from "react";
import {middleEllipsis} from "@/app/_utils/Utilities";

interface FileInfo {
  debugId?: string;
  name: string;
  author: string;
  imgSrc: string;
  assetId: string;
  assetType: AssetType;
  handleClick: () => void;
  currentAssetId?: string;
}

const FileCard: React.FC<FileInfo> = ({
  debugId,
  name,
  author,
  imgSrc,
  assetType,
  handleClick,
  currentAssetId,
}) => {
  const [boxShadow, setBoxShadow] = useState("inset 0 0 0 1px #CBDAF2");
  useEffect(() => {
    if (currentAssetId == debugId) {
      setBoxShadow("inset 0 0 0 2px " + color);
    } else {
      setBoxShadow("inset 0 0 0 1px #CBDAF2");
    }
  }, [currentAssetId]);


  const icon = getFileIcon(assetType);
  const color = getFileColor(assetType);

  let thumbnailSize;

  switch (assetType) {
    case AssetType.THREE_D:
      thumbnailSize = "contain";
      break;
    ///TODO: Que dependa de si tiene trasparencia y no del tipo de imagen.
    case AssetType.IMAGE:
      thumbnailSize = "cover";
      break;
  }

  return (
    <div
      style={
        {
          "--border-color": color,
          "--box-shadow": boxShadow,
        } as React.CSSProperties
      }
      className="file-card"
      onClick={handleClick}
    >
      <div className="file-card-info">
        <div
          className="file-card-color-line"
          style={{ backgroundColor: color }}
        />
        <div>
          {icon}

          <div className="file-card-title-container">
            <h1 style={{ color: color }}> {middleEllipsis(name, 13)}</h1>
            <h2>{"By " + middleEllipsis(author, 25)}</h2>
            {/*process.env.NODE_ENV === "development" && <p>{"ID:" + debugId}</p>*/}
          </div>
        </div>
      </div>
      <div style={{ padding: "0 15px" }}>
        <div
          style={{
            backgroundImage: "url(" + imgSrc + ")",
            backgroundSize: thumbnailSize,
          }}
          className="file-card-image-container"
        ></div>
      </div>
    </div>
  );
};

export default FileCard;
