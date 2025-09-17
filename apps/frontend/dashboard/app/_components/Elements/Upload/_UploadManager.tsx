"use client";
import "./_UploadStyle.css";
import UploadDropzone from "@/app/_components/Elements/Upload/_UploadDropzone";
import { UploadSVG } from "@/app/_components/Elements/SVG/Icons";
import { X_SVG } from "@/app/_components/Elements/SVG/Icons";
import { useIsDragging } from "@/app/_modules/IsDraggingProvider";
import { useEffect, useState } from "react";

import Lottie from "lottie-react";
import * as LoadingLottie from "@/app/_components/Elements/Lotties/Loading_Lottie.json";
import * as ReadyLottie from "@/app/_components/Elements/Lotties/Ready_Lottie.json";
import * as ErrorLottie from "@/app/_components/Elements/Lotties/Error_Lottie.json";

import { useParams, usePathname } from "next/navigation";
import { middleEllipsis } from "@/app/_utils/Utilities";

type FileUploading = {
  fileName: string;
  fileStatus: "uploading" | "ready" | "error";
  fileQueue: number;
  fileErrorCode?: string;
};

export default function UploadManager({
  setShowUploadWindow,
  showUploadWindow,
}: {
  setShowUploadWindow: any;
  showUploadWindow: Boolean;
}) {
  const [filesUploading, setFilesUploading] = useState<FileUploading[]>([]);



  return (
    <div className="upload-cards-containers">
      {filesUploading.map((file) => (
        <UploadInfo
          key={file.fileQueue}
          currentFile={file}
          setFilesUploading={setFilesUploading}
        />
      ))}
      {showUploadWindow ? (
        <UploadWindow
          setShowUploadWindow={setShowUploadWindow}
          setFilesUploading={setFilesUploading}
          filesUploading={filesUploading}
        />
      ) : null}
    </div>
  );
}

function UploadWindow({
  setShowUploadWindow,
  setFilesUploading,
  filesUploading,
}: {
  setShowUploadWindow: Function;
  setFilesUploading: Function;
  filesUploading: FileUploading[];
}) {
  const { isDraggingState, setIsDraggingState } = useIsDragging();
  const currentUrl = usePathname();
  const pageIndex = Number(currentUrl.split("/")[2]);

  const params = useParams();


  function handleCancelFullscreen() {
    const dragOutDetector = document.getElementById("DragOutDetector");
    if (dragOutDetector != null) {
      dragOutDetector.style.pointerEvents = "none";
    }
    setIsDraggingState(false);
    setShowUploadWindow(false);
  }

  function handleDrop() {
    console.log("Handling Drop");
    //Comprobamos si está drageando. Si es así quiere decir que está en fullscreen y hay que cerrar el fullscreen
    //De lo contrario dejamos abierta
    if (isDraggingState) {
      setIsDraggingState(false);
      setShowUploadWindow(false);
    }
  }

  //TODO: Por ahora sólo tenemos proyectos. En el futuro habrá que hacer un switch para cada tipo de contexto

  return (
    <div
      id="UploadWindow"
      className={
        isDraggingState
          ? "upload-window-main-container-fullscreen"
          : "upload-window-main-container"
      }
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        {currentUrl.includes("projects") &&
          pageIndex > 1 ? (
          <h1>Upload file to project {params.projectName}</h1>
        ) : (
          <h1>Upload file to personal files</h1>
        )}

        <button
          onClick={() => handleCancelFullscreen()}
          style={{ backgroundColor: "transparent", border: "none" }}
        >
          <X_SVG sizeMultiplier={0.15} color={"black"} />
        </button>
      </div>
      <div id="dropzone_container" className="dropzone-container">

        <UploadDropzone
          setFilesUploading={setFilesUploading}
          filesUploading={filesUploading}
          handleDrop={() => handleDrop()}
        >
          <div className="dropzone-content">
            <UploadSVG sizeMultiplier={1} color="#495363" />
            <p>
              Drag and drop or{" "}
              <span style={{ color: "#4486F4", fontWeight: "600" }}>
                Chose File
              </span>{" "}
              to upload
            </p>
            <div className="extensions-container ">
              <div className="extension" style={{ backgroundColor: "#00B282" }}>
                .fbx
              </div>
              <div className="extension" style={{ backgroundColor: "#00B282" }}>
                .glb
              </div>
              <div className="extension" style={{ backgroundColor: "#00B282" }}>
                .obj
              </div>
              <div className="extension" style={{ backgroundColor: "#FF6060" }}>
                .png
              </div>
              <div className="extension" style={{ backgroundColor: "#FF6060" }}>
                .jpg{" "}
              </div>
            </div>
          </div>
        </UploadDropzone>

      </div>
    </div>
  );
}

function UploadInfo({
  currentFile,
  setFilesUploading,
}: {
  currentFile: FileUploading;
  setFilesUploading: Function;
}) {

  const currentUrl = usePathname();
  const pageIndex = Number(currentUrl.split("/")[2]);

  const params = useParams();

  function closeUploadInfo() {
    setFilesUploading((prevFilesUploading: FileUploading[]) =>
      prevFilesUploading.filter(
        (file) => file.fileQueue !== currentFile.fileQueue
      )
    );
  }

  return (
    <div className="upload-info-main-container">
      {currentUrl.includes("projects") &&
        pageIndex > 1 ? (
        <h1>
          Uploading{" "}
          <span style={{ fontWeight: "bold" }}>{middleEllipsis(currentFile.fileName, 40)}</span> to
          project {params.projectName}
        </h1>
      ) : (
        <div>
          <h1>
            Uploading{" "}
            <span style={{ fontWeight: "bold" }}>{middleEllipsis(currentFile.fileName, 40)}</span>{" "}
            to personal files
          </h1>
          {currentFile.fileStatus == "error" &&
            <h2>
              Error!{" "}
              {currentFile.fileErrorCode == "diagnoser-importing-error"
                ? "There was a problem processing your file!"
                : currentFile.fileErrorCode == "diagnoser-empty-file-error"
                  ? "Your file is empty!"
                  : currentFile.fileErrorCode == "diagnoser-more-one-element-error"
                    ? "Your file has more than one element!"
                    : currentFile.fileErrorCode == "not-enough-storage-error"
                      ? "There is not enough space to upload the file!"
                      : currentFile.fileErrorCode == "file-size-error"
                        ? "Your file is too big for your tier!"
                        : null}
            </h2>}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 0.5fr" }}>
        {currentFile.fileStatus == "uploading" ? (
          <Lottie style={{ height: "60px" }} animationData={LoadingLottie} />
        ) : currentFile.fileStatus == "ready" ? (
          <Lottie
            style={{ height: "60px" }}
            loop={0}
            animationData={ReadyLottie}
          />
        ) : currentFile.fileStatus == "error" ? (
          <Lottie
            style={{ height: "60px" }}
            loop={0}
            animationData={ErrorLottie}
          />
        ) : null}
        {currentFile.fileStatus == "ready" ||
          currentFile.fileStatus == "error" ? (
          <button onClick={() => closeUploadInfo()}>
            <X_SVG sizeMultiplier={0.15} color={"black"} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
