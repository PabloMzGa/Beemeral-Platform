"use client";

import {
  FlagSVG,
  FolderSVG,
  LayersSVG,
  FileSVG,
} from "@/app/_components/Elements/SVG/Icons";
import React from "react";

import { usePathname } from "next/navigation";
import Link from "next/link";

export function NavColumnButtons() {
  const currentUrl = usePathname();

  return (
    <div>
      <NavButton
        icon={<FlagSVG sizeMultiplier={1.2} color={"#1E3050"} />}
        text="Home"
        currentUrl={currentUrl}
        url="/"
      />

      {/*
      <NavButton
        icon={<FolderSVG sizeMultiplier={1.2} color={"#1E3050"} />}
        text="Projects"
        currentUrl={currentUrl}
        url="/projects"
      />
             <NavButton
        icon={<LayersSVG sizeMultiplier={1.2} color={"#1E3050"} />}
        text="Collections"
        selected={navContextState.navPageType == NavPageType.COLLECTIONS}
        onClick={() => handleNavigation(NavPageType.COLLECTIONS, 0)}
      />
      */}

      <NavButton
        icon={<FileSVG sizeMultiplier={1.2} color={"#1E3050"} />}
        text="Files"
        currentUrl={currentUrl}
        url="/files"
      />
    </div>
  );
}

function NavButton({
  icon,
  text,
  url,
  currentUrl,
}: {
  icon: any;
  text: string;
  url: string;
  currentUrl: string;
}) {
  let selected = currentUrl == url;

  const iconWithColor = React.cloneElement(icon, {
    color: selected ? "white" : "#1E3050",
  });

  return (
    <div
      className={
        selected
          ? "NavColumn-Navigation-Button-Selected"
          : "NavColumn-Navigation-Button-Unselected"
      }
    >
      <Link href={url} className="NavColumn-Navigation-Button">
        <div>{iconWithColor}</div>
        <p style={{ color: selected ? "white" : "#1E3050" }}>{text}</p>
      </Link>
    </div>
  );
}
