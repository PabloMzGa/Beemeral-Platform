"use client";
import React from "react";
import { useDropzone } from "react-dropzone";
import { useCallback } from "react";
import { useUserInfo } from "@/app/_modules/UserInfoProvider";
import axios from "axios";
import { useAssetUpdateTrigger } from "@/app/_modules/AssetUpdateTriggerProvider";
import { usePathname } from "next/navigation";

import { getCsrfToken } from "next-auth/react";

export default function UploadDropzone({
  children,
  filesUploading,
  setFilesUploading,
  handleDrop,
}) {


  const currentPath = usePathname();
  const currentPathType = currentPath.split("/")[2];

  console.log("currentPath", currentPathType)

  const currentProjectId = currentPathType === "projects" ? currentPath.split("/")[3] : null;

  console.log("currentProjectId", currentProjectId)


  return (
    <Dropzone
      projectId={currentProjectId}
      filesUploading={filesUploading}
      setFilesUploading={setFilesUploading}
      handleDrop={handleDrop}
    >
      {children}
    </Dropzone>
  );
}

//Componente con el Dropzone para subir archivos
function Dropzone({
  children,
  projectId = 0,
  filesUploading,
  setFilesUploading,
  handleDrop,
}) {
  const { userInfoState } = useUserInfo();
  const { assetUpdateTrigger, setAssetUpdateTrigger } = useAssetUpdateTrigger();
  if (projectId == null) {
    projectId = 0;
  }
  console.log("projectId", projectId)

  //Función para cuando se arrastra un archivo
  const onDrop = useCallback((acceptedFiles) => {
    // Do something with the files
    //console.log("He recibido archivos");
    handleDrop();
  }, []);

  //Función para validar el formato del archivo
  function fileFormatValidator(file) {
    if (file.name != null) {
      //Consigue la extensión del archivo
      const fileExtension = file.name.slice(
        ((file.name.lastIndexOf(".") - 1) >>> 0) + 2
      );
      if (
        fileExtension != "fbx" &&
        fileExtension != "obj" &&
        fileExtension != "glb" &&
        fileExtension != "gltf" &&
        fileExtension != "jpg" &&
        fileExtension != "jpeg" &&
        fileExtension != "png"
      ) {
        return {
          code: "No-compatible-file-detected",
          message: "Tu archivo no es compatible",
        };
      }
    }
  }
  //Función para cuando se acepta el archivo
  const onDropAccepted = useCallback((acceptedFiles) => {
    //console.log("He aceptado Archivos");
    onSubmit(acceptedFiles, projectId);
  });

  function handleUploadLocalError(errorCode, file, fileQueue) {
    console.log(file);
    setFilesUploading([
      ...filesUploading,
      {
        fileName: file.name,
        fileStatus: "error",
        fileQueue: fileQueue,
        fileErrorCode: errorCode,
      },
    ]);
  }

  //Funcion para cuando se envia el archivo
  const onSubmit = async (file, projectId = 0) => {
    console.log("Enviando archivos");
    // Check if a file is provided
    if (!file) {
      console.log("No file provided");
      return;
    }
    let fileQueue = 0;
    //Intenta enviar el archivo
    try {
      // Comprobamos si el archivo es del tamaño suficiente al permitido para el usuario
      const fileSize = file[0].size;
      const fileSizeInMegabytes = fileSize / (1024 * 1024);
      switch (userInfoState.tier) {
        case 1:
          if (fileSizeInMegabytes > process.env.NEXT_PUBLIC_INDIE_MAX_FILE_MB) {
            console.log("ERROR: File too big for tier 1");
            handleUploadLocalError("file-size-error", file[0], fileQueue);
            return;
          }
          //LATE-TODO: Esto dará problemas cuando un usuario llegue a los 8Tb porque el BigInt llega hasta esa cantidad de bytes
          if (
            Number(BigInt(fileSize) + userInfoState.storageUsed) / 1024 ** 3 >
            process.env.NEXT_PUBLIC_INDIE_MAX_STORAGE_GB
          ) {
            console.log("ERROR: Not enough space for tier 1");
            handleUploadLocalError(
              "not-enough-storage-error",
              file[0],
              fileQueue
            );
            return;
          }

        case 2:
          if (fileSizeInMegabytes > process.env.NEXT_PUBLIC_PRO_MAX_FILE_MB) {
            console.log("ERROR: File too big for tier 2");
            handleUploadLocalError("file-size-error", file[0], fileQueue);
            return;
          }
          if (
            Number(BigInt(fileSize) + userInfoState.storageUsed) / 1024 ** 3 >
            process.env.NEXT_PUBLIC_PRO_MAX_STORAGE_GB
          ) {
            console.log("ERROR: Not enough space for tier 2");
            handleUploadLocalError(
              "not-enough-storage-error",
              file[0],
              fileQueue
            );
            return;
          }
        case 3:
          if (
            fileSizeInMegabytes > process.env.NEXT_PUBLIC_ADVANCED_MAX_FILE_MB
          ) {
            console.log("ERROR: File too big for tier 3");
            handleUploadLocalError("file-size-error", file[0], fileQueue);
            return;
          }
          if (
            Number(BigInt(fileSize) + userInfoState.storageUsed) / 1024 ** 3 >
            process.env.NEXT_PUBLIC_ADVANCED_MAX_STORAGE_GB
          ) {
            console.log("ERROR: Not enough space for tier 3");
            handleUploadLocalError(
              "not-enough-storage-error",
              file[0],
              fileQueue
            );
            return;
          }
      }

      if (filesUploading.length > 0) {
        fileQueue = filesUploading[filesUploading.length - 1].fileQueue + 1;
      }
      //Indicamos al UploadManager que estamos subiendo un archivo
      setFilesUploading([
        ...filesUploading,
        {
          fileName: file[0].name,
          fileStatus: "uploading",
          fileQueue: fileQueue,
        },
      ]);
      console.log(file[0].name)
      const formData = new FormData();
      formData.append("file", file[0]);
      formData.append("lastModifiedDate", new Date(file[0].lastModifiedDate))

      //Por alguna razon no se envía correctamente el nombre del archivo si tiene caracteres especiales
      //así que lo enviamos por separado.
      formData.append("originalName", file[0].name);

      if (projectId != 0) {
        formData.append("projectId", projectId);
      }
      // Send the file using Axios
      let response;

      const csrfToken = await getCsrfToken();

      if (process.env.NODE_ENV === "development") {
        response = await axios.post(
          "http://localhost:3501/post-asset",
          formData,
          {
            headers: {
              'X-CSRF-TOKEN': csrfToken
            },
            withCredentials: true,
          }
        );
      } else if (process.env.NODE_ENV === "production") {
        response = await axios.post(
          "https://api.beemeral.com/post-asset",
          formData,
          {
            headers: {
              'X-CSRF-TOKEN': csrfToken
            },
            withCredentials: true,
          }
        );
      } else {
        console.log("Error en el entorno");
      }

      setAssetUpdateTrigger({
        trigger: !assetUpdateTrigger,
        updateType: "UPLOAD",
      });

      console.log("File sent successfully");

      setFilesUploading((prevFilesUploading) =>
        prevFilesUploading.map((file) =>
          file.fileQueue === fileQueue
            ? {
              ...file,
              fileName: file.fileName,
              fileStatus: "ready",
              fileQueue: fileQueue,
            }
            : file
        )
      );
    } catch (error) {
      console.error("Error sending file:", error);
      let errorCode = "";
      if (error.response != undefined) {
        //TODO: Hacer que los errores no sean sólo codigos numéricos sino algo clasificado por tipo de error según el origen
        //para que sea más descriptivo
        switch (error.response.data.code) {
          case 1:
            errorCode = "diagnoser-importing-error";
            break;
          case 2:
            errorCode = "diagnoser-empty-file-error";
            break;
          case 3:
            errorCode = "diagnoser-more-one-element-error";
            break;
          default:
            errorCode = "unknown-error";
            break;
        }
      } else {
        errorCode = "unknown-error";
      }

      setFilesUploading((prevFilesUploading) =>
        prevFilesUploading.map((file) =>
          file.fileQueue === fileQueue
            ? {
              ...file,
              fileName: file.fileName,
              fileStatus: "error",
              fileQueue: fileQueue,
              fileErrorCode: errorCode,
            }
            : file
        )
      );
    }
  };

  //Constantes para el Dropzone
  const {
    getRootProps,
    fileRejections,
    getInputProps,
    isDragActive,
    isDragAccept,
  } = useDropzone({
    noClick: false,
    onDrop,
    onDropAccepted,
    accept: {
      "application/octet-stream": [".fbx", ".glb", ".obj", ".gltf"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
    },
    maxFiles: 1,
    validator: fileFormatValidator,
  });

  const className = isDragActive ? "Dropzone-Active" : "Dropzone";

  return (
    //TODO: Revisar esto porque no parece demasiado flexible
    <div
      {...getRootProps()}
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "content-box",
        cursor: "pointer",
      }}
    >
      {children}
      <input {...getInputProps()} />
    </div>
  );
}
