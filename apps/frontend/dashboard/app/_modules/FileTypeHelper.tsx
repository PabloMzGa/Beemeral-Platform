import { MeshFileIcon, ImageFileIcon } from "@/app/_components/Elements/SVG/FileIcons"
import { AssetType } from "@prisma/client";



export function getFileIcon(assetType: AssetType) {
    switch (assetType) {
      case "THREE_D":
        return (<MeshFileIcon />) as React.ReactNode;

      case "IMAGE":
        return (<ImageFileIcon />) as React.ReactNode;
      default:
        return (<div />) as React.ReactNode;

      case "IMAGE":
        return
    }
  }

  export function getFileColor(assetType: AssetType) {
    switch (assetType) {
      case "THREE_D":
        return "#2A75F3";
      case "IMAGE":
        return "#d82626"
      default:
        return "#000";
    }
  }