"use client";

import React, { useEffect, useState } from "react";
import NavColum from "./_components/Elements/NavColumn/NavColumn";
import { UserInfoProvider } from "@/app/_modules/UserInfoProvider";
import { AssetUpdateTriggerProvider } from "@/app/_modules/AssetUpdateTriggerProvider";
import UploadManager from "@/app/_components/Elements/Upload/_UploadManager";

import {
  IsDraggingFileProvider,
  useIsDragging,
} from "@/app/_modules/IsDraggingProvider";

import NewButton from "@/app/_components/Elements/NavColumn/NewButton"

export default function MainLayout({
  children, // will be a page or nested layout
  NavBar,
}: {
  children: React.ReactNode;
  NavBar: React.ReactNode;
}) {
  const [showUploadWindow, setShowUploadWindow] = useState(false);

  return (
    <UserInfoProvider>
      <AssetUpdateTriggerProvider>
        <IsDraggingFileProvider>

          <div
            style={{ display: "grid", gridTemplateColumns: "0.14fr 1fr" }}
          >
            <NavColum>
              <NewButton
                setShowUploadWindow={setShowUploadWindow}
                showUploadWindow={showUploadWindow}
              />
            </NavColum>

            <DragDetector
              setShowUploadWindow={setShowUploadWindow}
              showUploadWindow={showUploadWindow}
            />
            <div>
              <UploadManager
                setShowUploadWindow={setShowUploadWindow}
                showUploadWindow={showUploadWindow}
              />
              {NavBar}
              <div
                id="Background"
                style={{
                  backgroundColor: "#EBEBEB",
                  height: "100vh",
                  overflow: "auto",
                }}
              >
                {children}
              </div>
            </div>
          </div>
        </IsDraggingFileProvider>
      </AssetUpdateTriggerProvider>
    </UserInfoProvider>
  );
}

function DragDetector({
  setShowUploadWindow,
  showUploadWindow,
}: {
  setShowUploadWindow: any;
  showUploadWindow: boolean;
}) {
  const { isDraggingState, setIsDraggingState } = useIsDragging();

  useEffect(() => {
    const handleDragEnter = (e: DragEvent) => {
      // TODO: The check doesn't work, so instead of being called the first time it's called every time you hover over
      // an element. I'm not sure if it's due to the async nature of setIsDraggingState, but for now it works although it could be optimized
      if (e.dataTransfer?.items) {
        for (let i = 0; i < e.dataTransfer.items.length; i++) {
          if (e.dataTransfer.items[i].kind === 'file') {
            e.preventDefault(); // Prevent the browser's default behavior
            setIsDraggingState(true);
            setShowUploadWindow(true);
            break;
          }
        }
      }
    };

    const handleDragLeave = (e: any) => {
      if (e.relatedTarget == null && e.buttons != 0) {
        if (showUploadWindow == true) {
          setShowUploadWindow(false);
          setIsDraggingState(false);
        }
      }
    };

    const handleDragEnd = (e: any) => {
      setIsDraggingState(false);
      setShowUploadWindow(false);
    };
    /*
        const handleDrop = (e: any) => {
          e.preventDefault();
          setIsDraggingState(false);
          setShowUploadWindow(false);
        };*/

    document.body.addEventListener("dragenter", handleDragEnter);
    document.body.addEventListener("dragleave", handleDragLeave);
    document.body.addEventListener("dragend", handleDragEnd);

    return () => {
      document.body.removeEventListener("dragenter", handleDragEnter);
      document.body.removeEventListener("dragleave", handleDragLeave);
      document.body.removeEventListener("dragend", handleDragEnd);
    };
  }, [isDraggingState, showUploadWindow]);

  return <div style={{ position: "absolute" }}></div>;
}
