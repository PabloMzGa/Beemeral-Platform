"use client";

import { useEffect, useState, useRef } from "react";
import RadialChart from "../_RadialChart";
import axios from "axios";
import "./_QuickView.css";
import { X_SVG } from "@/app/_components/Elements/SVG/Icons";
import { AssetType } from "@prisma/client";
import { getFileColor, getFileIcon } from "@/app/_modules/FileTypeHelper";
import { useAssetUpdateTrigger } from "@/app/_modules/AssetUpdateTriggerProvider";
import React from "react";
import Link from "next/link";
import { getCsrfToken } from "next-auth/react";
import { AspectRatio } from "@mantine/core";
import { middleEllipsis } from "@/app/_utils/Utilities";

interface DetailView {
  name: string;
  component: React.ReactElement;
}

interface AssetData {
  //Datos Universales
  assetId: string;
  assetName: string;
  assetType: AssetType;
  uploadDate: string;
  updatedDate: string;
  creationDate: string;
  projects: any[];
  size: number;
  extension: string;

  //Datos 3D
  triangleDensityScore: number;
  unoptimizedFacesScore: number;
  doubleVerticesScore: number;
  vertexDensityScore: number;
  ngonCountScore: number;
  reversedFacesScore: number;

  triangleDensityValue: number;
  unoptimizedFacesCount: number;
  doubleVerticesCount: number;
  vertexDensityValue: number;
  ngonCount: number;
  reversedFacesCount: number;

  vertexCount: number;
  splitNormalsCount: number;
  uVVertexCount: number;
  totalComputedVertexCount: number;
  sizeMagnitude: number;
  triangleCount: number;
  faceCount: number;

  //Datos Imagen
  width: number;
  height: number;
  channelsCount: number;
  bitDepth: number;
  hasAlpha: boolean;
  hasInterlacing?: boolean | null;
  isPowerOfTwo: boolean;
}

interface FileInfo {
  name: string;
  author: string;
  imgSrc: string;
  assetId: string;
  assetType: AssetType;
  debugId?: string;
}

export default function QuickView({
  assetId,
  assetType,
  exit_function,
  files,
  setFiles,
}: {
  assetId: string;
  assetType: AssetType;
  exit_function: () => void;
  files: FileInfo[];
  setFiles: Function;
}) {
  //Estado que guarda los datos del asset
  //TODO: Cambiar el tipo de assetData a un tipo que se adapte a todos los tipos de assets
  const [assetData, setAssetData] = useState<AssetData>({
    //Datos Universales
    assetId: "",
    assetName: "",
    assetType: assetType,
    uploadDate: "",
    updatedDate: "",
    creationDate: "",
    projects: [],
    size: 0,
    extension: "",

    //Datos 3D
    triangleDensityScore: 0,
    unoptimizedFacesScore: 0,
    doubleVerticesScore: 0,
    vertexDensityScore: 0,
    ngonCountScore: 0,
    reversedFacesScore: 0,

    triangleDensityValue: 0,
    unoptimizedFacesCount: 0,
    doubleVerticesCount: 0,
    vertexDensityValue: 0,
    ngonCount: 0,
    reversedFacesCount: 0,

    vertexCount: 0,
    splitNormalsCount: 0,
    uVVertexCount: 0,
    totalComputedVertexCount: 0,
    sizeMagnitude: 0,
    triangleCount: 0,
    faceCount: 0,

    //Datos Imagen
    width: 0,
    height: 0,
    channelsCount: 0,
    hasInterlacing: null,
    bitDepth: 0,
    hasAlpha: false,
    isPowerOfTwo: false,
  });

  const diagnoserRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log("useEffect QuickView");
    GetAssetData(assetId);
    return () => {
      // Cleanup code here
    };
  }, [assetId]);

  //Función que recupera los datos del asset
  async function GetAssetData(asset_id: string) {
    try {
      const response = await axios.get("/api/assets/get-asset-info", {
        params: { id: asset_id, type: assetType },
      });
      console.log("Response from API");
      console.log(response.data);
      let assetDataObj = {
        assetId: response.data.id,
        assetName: response.data.name,
        assetType: response.data.assetType,
        updatedDate: response.data.updatedDate,
        uploadDate: response.data.uploadDate,
        projects: response.data.projects,
        size: response.data.fileSize,
        extension: response.data.fileExtension,
      } as AssetData;

      switch (assetType) {
        case "THREE_D":
          assetDataObj.triangleDensityScore = convertScore(
            response.data.assetInfo3d.triangleDensityValue,
            700,
            0
          );
          assetDataObj.unoptimizedFacesScore =
            response.data.assetInfo3d.unptimizedFacesCount > 0
              ? 100 -
                (response.data.assetInfo3d.unoptimizedFacesCount /
                  response.data.assetInfo3d.faceCount) *
                  100
              : 100;
          assetDataObj.doubleVerticesScore =
            response.data.assetInfo3d.doubleVerticesCount > 0
              ? 100 -
                (response.data.assetInfo3d.doubleVerticesCount /
                  response.data.assetInfo3d.vertexCount) *
                  100
              : 100;
          assetDataObj.vertexDensityScore = convertScore(
            response.data.assetInfo3d.vertexDensityValue,
            700,
            0
          );
          assetDataObj.ngonCountScore =
            response.data.assetInfo3d.ngonCount > 0
              ? 100 -
                (response.data.assetInfo3d.ngonCount /
                  response.data.assetInfo3d.faceCount) *
                  100
              : 100;

          assetDataObj.reversedFacesScore =
            response.data.assetInfo3d.reversedFacesCount > 0
              ? 100 -
                (response.data.assetInfo3d.reversedFacesCount /
                  response.data.assetInfo3d.faceCount) *
                  100
              : 100;

          assetDataObj.triangleDensityValue =
            response.data.assetInfo3d.triangleDensityValue;
          assetDataObj.unoptimizedFacesCount =
            response.data.assetInfo3d.unoptimizedFacesCount;
          assetDataObj.doubleVerticesCount =
            response.data.assetInfo3d.doubleVerticesCount;
          assetDataObj.vertexDensityValue =
            response.data.assetInfo3d.vertexDensityValue;
          assetDataObj.ngonCount = response.data.assetInfo3d.ngonCount;
          assetDataObj.reversedFacesCount =
            response.data.assetInfo3d.reversedFacesCount;
          assetDataObj.vertexCount = response.data.assetInfo3d.vertexCount;
          assetDataObj.splitNormalsCount =
            response.data.assetInfo3d.splitNormalsCount;
          assetDataObj.uVVertexCount = response.data.assetInfo3d.uvVertexCount;
          assetDataObj.totalComputedVertexCount =
            response.data.assetInfo3d.vertexCount +
            response.data.assetInfo3d.uvVertexCount +
            response.data.assetInfo3d.splitNormalsCount;
          assetDataObj.sizeMagnitude = response.data.assetInfo3d.sizeMagnitude;
          assetDataObj.triangleCount = response.data.assetInfo3d.triangleCount;
          assetDataObj.faceCount = response.data.assetInfo3d.faceCount;

          break;

        case "IMAGE":
          assetDataObj.width = response.data.assetInfoImage.width;
          assetDataObj.height = response.data.assetInfoImage.height;
          assetDataObj.channelsCount =
            response.data.assetInfoImage.channelsCount;
          assetDataObj.bitDepth = response.data.assetInfoImage.bitDepth;
          assetDataObj.hasAlpha = response.data.assetInfoImage.hasAlpha;
          assetDataObj.hasInterlacing =
            response.data.assetInfoImage.hasInterlacing;
          assetDataObj.isPowerOfTwo = response.data.assetInfoImage.isPowerOfTwo;
          break;
      }
      console.log("AssetDataObj");
      console.log(assetDataObj);
      setAssetData(assetDataObj);
    } catch (error) {
      console.log(error);
    }

    //Función que convierte un valor en un rango a otro rango de 0 a 100, invirtiéndolo por defecto
    function convertScore(
      old_score: number,
      old_min: number,
      old_max: number,
      new_min = 0,
      new_max = 100
    ) {
      const score =
        ((old_score - old_min) / (old_max - old_min)) * (new_max - new_min) +
        new_min;

      return Math.max(new_min, Math.min(score, new_max));
    }
  }

  const icon = getFileIcon(assetType);
  const color = getFileColor(assetType);

  return (
    <div ref={diagnoserRef} id="AssetDiagnoser" className="asset-diagnoser">
      <div className="asset-diagnoser-container">
        <div
          id="assetNameContainer"
          className="asset-diagnoser-title-container"
        >
          <div style={{ display: "grid", gridTemplateColumns: "4fr 1fr" }}>
            <div
              style={{ display: "flex", gap: "8px", alignItems: "baseline" }}
            >
              {icon}
              <h3
                id="assetName"
                className="asset-diagnoser-title"
                style={{ color: color }}
              >
                {middleEllipsis(assetData.assetName, 30)}
              </h3>
            </div>
            <button onClick={exit_function} className="close-button">
              <X_SVG sizeMultiplier={0.25} color={color} />
            </button>
          </div>
        </div>
        <AssetInfoNavBar
          assetType={assetType}
          files={files}
          setFiles={setFiles}
          assetId={assetId}
          assetName={assetData.assetName}
          components={[
            {
              name: "Technical Diagnoser",
              component:
                assetType === "THREE_D" ? (
                  <AssetInfo3D assetData={assetData} />
                ) : assetType === "IMAGE" ? (
                  <AssetInfoImage
                    assetData={assetData}
                    diagnoserRef={diagnoserRef.current}
                  />
                ) : (
                  <div />
                ),
            },
            {
              name: "Asset Details",
              component: <AssetDetils assetData={assetData} />,
            },
          ]}
        />
      </div>
    </div>
  );
}

//TODO: No tiene sentido que sea la NavBar la que contenga las tabs. Debería simplemente encargarse de setear
//el estado de la tab activa y de mover la barra activa. Las tabs deberían estar en el componente padre.
function AssetInfoNavBar({
  components,
  assetType,
  files,
  setFiles,
  assetId,
  assetName,
}: {
  components: DetailView[];
  assetType: AssetType;
  files: FileInfo[];
  setFiles: Function;
  assetId: string;
  assetName: string;
}) {
  const [activeTab, setActiveTab] = useState(0);

  const barRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef(
    components.map(() => React.createRef<HTMLButtonElement>())
  );

  function distanceToWindowBottom(element: any) {
    if (element != null) {
      const rect = element.getBoundingClientRect();
      const distance = window.innerHeight - rect.bottom;
      return distance;
    }
  }

  //TODO: Ademas del bug que al hacer resize la barra se ve moverse un momento, hay otro bug que hace que al hacer zoom
  //mientras la barra no está en el primer elemento de la navbar, esta se queda bloqueada hasta que se clica en el primer elemento
  useEffect(() => {
    let previousRatio =
      window.innerWidth / document.documentElement.clientWidth;

    const handleResize = () => {
      // Add code here to handle the zoom event
      const button = buttonRefs.current[activeTab].current;
      const bar = barRef.current;

      const finalPosition = button?.offsetLeft + "px";
      const finalWidth = button?.offsetWidth + "px";
      let distaceToBottom = distanceToWindowBottom(button);
      if (distaceToBottom != null) {
        distaceToBottom -= 10;
        bar?.style.setProperty("bottom", distaceToBottom + "px");
      }

      bar?.animate(
        [
          {
            minWidth: bar.style.minWidth,
            left: bar.style.left,
          },
          {
            minWidth: finalWidth,
            left: finalPosition,
          },
        ],
        {
          duration: 100,
          easing: "ease-in-out",
          fill: "forwards",
        }
      );
    };

    window.addEventListener("resize", handleResize);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const button = buttonRefs.current[activeTab].current;
    const bar = barRef.current;

    const finalPosition = button?.offsetLeft + "px";
    const finalWidth = button?.offsetWidth + "px";

    let distaceToBottom = distanceToWindowBottom(button);
    if (distaceToBottom != null) {
      distaceToBottom -= 10;
      bar?.style.setProperty("bottom", distaceToBottom + "px");
    }

    bar?.animate(
      [
        {
          minWidth: bar.style.minWidth,
          left: bar.style.left,
        },
        {
          minWidth: finalWidth,
          left: finalPosition,
        },
      ],
      {
        duration: 100,
        easing: "ease-in-out",
        fill: "forwards",
      }
    );
  }, [activeTab]);

  function handleClick(id: number) {
    setActiveTab(id);
  }

  return (
    <div>
      <div className="asset-info-nav-bar">
        {components.map((component, index) => {
          return (
            <button
              key={index}
              ref={buttonRefs.current[index]}
              onClick={() => handleClick(index)}
              id={"asset-info-navbar-button-" + index}
            >
              {component.name}
            </button>
          );
        })}
        <div
          ref={barRef}
          id="asset-info-nav-bar-active-bar"
          className="active-bar"
          style={{ backgroundColor: getFileColor(assetType) }}
        ></div>
      </div>
      <div className="asset-info-nav-bar-line"></div>
      <div style={{ display: "flex", flexDirection: "column", gap: "60px" }}>
        {components[activeTab].component}
        <ButtonsContainer
          files={files}
          setFiles={setFiles}
          assetId={assetId}
          assetName={assetName}
        />
      </div>
    </div>
  );
}

function ButtonsContainer({
  files,
  setFiles,
  assetId: asset_id,
  assetName,
}: {
  files: FileInfo[];
  setFiles: Function;
  assetId: string;
  assetName: string;
}) {
  const { assetUpdateTrigger, setAssetUpdateTrigger } = useAssetUpdateTrigger();
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  async function DonwloadAsset(asset_id: string) {
    try {
      const csrfToken = await getCsrfToken();

      let response;
      if (process.env.NODE_ENV === "development") {
        response = await axios.get("http://localhost:3501/get-asset", {
          params: { id: asset_id },
          withCredentials: true,
          headers: {
            "X-CSRF-Token": csrfToken,
          },
        });
      } else if (process.env.NODE_ENV === "production") {
        response = await axios.get("https://api.beemeral.com/get-asset", {
          params: { id: asset_id },
          withCredentials: true,
          headers: {
            "X-CSRF-Token": csrfToken,
          },
        });
      } else {
        console.log("Error en el entorno");
        return;
      }

      const fileResponse = await axios.get(response?.data.url, {
        responseType: "blob",
      });
      //const url = response.data.url;
      const url = window.URL.createObjectURL(new Blob([fileResponse.data]));
      const link = document.createElement("a");
      link.href = url;
      const newFilename =
        response?.data.assetName + "." + response?.data.assetExtension;
      link.setAttribute("download", newFilename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.log(error);
    }
  }
  async function DeleteAsset(asset_id: string) {
    try {
      setShowDeleteConfirmation(false);
      const response = await axios.get("/api/assets/delete-asset", {
        params: { id: asset_id },
      });

      const updatedFiles = files.filter((file) => file.assetId !== asset_id);
      setFiles(updatedFiles);
      //setUploadAssetTrigger(!uploadAssetTrigger);
      setAssetUpdateTrigger({
        trigger: !assetUpdateTrigger.trigger,
        updateType: "DELETE",
      });
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="quick-view-buttons-container">
      <button
        style={{ width: "150px" }}
        className="dark-button"
        onClick={() => DonwloadAsset(asset_id)}
      >
        Download
      </button>
      <button
        style={{ width: "150px" }}
        className="danger-element"
        onClick={() => setShowDeleteConfirmation(true)}
      >
        Delete
      </button>
      {showDeleteConfirmation && (
        <div className="delete-confirmation-container">
          <div className="delete-confirmation-card">
            <button
              disabled
              style={{
                backgroundColor: "transparent",
                padding: "0",
                margin: "0",
                alignSelf: "flex-start",
                marginTop: "20px",
                marginRight: "20px",
                visibility: "hidden",
              }}
            >
              <X_SVG sizeMultiplier={0.15} color={"black"} />
            </button>
            <div className="delete-confirmation-card-content">
              <h1>
                Are you sure you want to delete{" "}
                <span style={{ fontWeight: "bold" }}>{assetName}</span>
              </h1>
              <button
                className="danger-element"
                style={{ width: "150px" }}
                onClick={() => DeleteAsset(asset_id)}
              >
                Delete
              </button>
            </div>
            <button
              style={{
                backgroundColor: "transparent",
                padding: "0",
                margin: "0",
                alignSelf: "flex-start",
                marginTop: "20px",
                marginRight: "20px",
              }}
              onClick={() => setShowDeleteConfirmation(false)}
            >
              <X_SVG sizeMultiplier={0.15} color={"black"} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

//TODO: Los botones de descargar y borrar deberían ir en Quickview, no en AssetInfo3D, para no tener que repetirlos.
function AssetInfo3D({ assetData }: { assetData: any }) {
  return (
    <div>
      <div>
        <div className="radial-chart-container">
          {assetData.triangleDensityScore != undefined && (
            <RadialChart
              values={[
                assetData.triangleDensityScore,
                assetData.unoptimizedFacesScore,
                assetData.doubleVerticesScore,
                assetData.vertexDensityScore,
                assetData.ngonCountScore,
                assetData.reversedFacesScore,

                assetData.triangleDensityValue,
                assetData.unoptimizedFacesCount,
                assetData.doubleVerticesCount,
                assetData.vertexDensityValue,
                assetData.ngonCount,
                assetData.reversedFacesCount,
              ]}
            />
          )}
        </div>
      </div>
      <div id="infoContainer" style={{ display: "grid" }}>
        <div id="dataContainer" className="asset-diagnoser-data-container">
          <div id="dataLabels" className="asset-data-diagnoser-data-subgrid">
            <div>Vertex Count</div>
            <div>Split Normals</div>
            <div>UV Vertex Count</div>
            <div>Total Computed Vertex Count</div>
            <div>Triangle Count</div>
            <div>Face Count</div>
            <div>Size Magnitude</div>
          </div>
          <div
            id="DataGridMiddleBorder"
            className="asset-diagnoser-data-middle-border"
          ></div>
          <div
            id="dataValues"
            style={{ justifyContent: "end", paddingRight: "30px" }}
            className="asset-data-diagnoser-data-subgrid"
          >
            <div>{assetData.vertexCount}</div>
            <div>{assetData.splitNormalsCount}</div>
            <div>{assetData.uVVertexCount}</div>
            <div>{assetData.totalComputedVertexCount}</div>
            <div>{assetData.triangleCount}</div>
            <div>{assetData.faceCount}</div>
            <div>{assetData.sizeMagnitude}</div>
          </div>
        </div>
        {/*
        <div
          id="moreInfoArea"
          className="asset-diagnoser-see-more-info-container"
        >
        
          <button className="asset-diagnoser-see-more-info-button">
            See all info &nbsp;&nbsp; {">"} &nbsp;&nbsp;&nbsp;&nbsp;
          </button>
        </div>
           */}
      </div>
    </div>
  );
}

//TODO: Sería mejor cargar una versión optimizada de la imagen para mostrarla en el diagnoser
//en vez de el archivo en sí. Porque sino podemos cargar texturas de Mb de tamaño.
//Aunque habría que investigar las herramientas de inspección de imágenes
//y saber que información se pierde al hacerla webp
//Además, hay que estudiar como funciona Next/Image o alguna alternativa. He perdido mucho tiempo intentando que funcione
function AssetInfoImage({
  assetData,
  diagnoserRef,
}: {
  assetData: AssetData;
  diagnoserRef: HTMLDivElement | null;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
      <div className="asset-info-image-container">
        <div className="image-card">
            <img
              src={
                "https://" +
                process.env.NEXT_PUBLIC_AWS_BUCKET_NAME +
                ".s3.eu-south-2.amazonaws.com/" +
                assetData.assetId +
                "." +
                assetData.extension
              }
              alt={assetData.assetName}
            />
        </div>
      </div>
      <div id="infoContainer" style={{ display: "grid" }}>
        <div id="dataContainer" className="asset-diagnoser-data-container">
          <div id="dataLabels" className="asset-data-diagnoser-data-subgrid">
            <div>Width</div>
            <div>Height</div>
            <div>Channels count</div>
            <div>Bit Depth</div>
            <div>Has Alpha</div>
            {assetData.hasInterlacing != null && <div>Has Interlacing</div>}
            <div>Is Power of Two</div>
          </div>
          <div
            id="DataGridMiddleBorder"
            className="asset-diagnoser-data-middle-border"
          ></div>
          <div
            id="dataValues"
            style={{ justifyContent: "end", paddingRight: "30px" }}
            className="asset-data-diagnoser-data-subgrid"
          >
            <div>{assetData.width}</div>
            <div>{assetData.height}</div>
            <div>{assetData.channelsCount}</div>
            <div>{assetData.bitDepth}</div>
            <div>{assetData.hasAlpha ? "Yes" : "No"}</div>
            {assetData.hasInterlacing != null && (
              <div>{assetData.hasInterlacing ? "Yes" : "No"}</div>
            )}
            <div>{assetData.isPowerOfTwo ? "Yes" : "No"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssetDetils({ assetData }: { assetData: AssetData }) {
  function formatBytes(bytes: number) {
    if (bytes < 1024) return bytes + " Bytes";
    else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + " KB";
    else if (bytes < 1073741824) return (bytes / 1048576).toFixed(2) + " MB";
    else return (bytes / 1073741824).toFixed(2) + " GB";
  }

  function formatDate(date: string) {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return new Date(date).toLocaleDateString("en-US", options);
  }
  console.log(assetData);
  return (
    <div className="asset-details-container">
      <div className="asset-details-data-container">
        <h1>Size</h1>
        <p>{formatBytes(assetData.size)}</p>
      </div>

      <div className="asset-details-data-container">
        <h1>Owner</h1>
        <p>You</p>
      </div>

      <div className="asset-details-data-container">
        <h1>Extension</h1>
        <p>{assetData.extension}</p>
      </div>

      <div className="asset-details-data-container">
        <h1>Updated</h1>
        <p>{formatDate(assetData.updatedDate)}</p>
      </div>

      <div className="asset-details-data-container">
        <h1>Uploaded</h1>
        <p>{formatDate(assetData.uploadDate)}</p>
      </div>

      <div className="asset-details-data-container" style={{ gap: "10px" }}>
        <h1>Assigned to the projects:</h1>

        {assetData.projects.length > 0 ? (
          <div className="asset-details-project-name-container">
            {assetData.projects.map((project, index) => {
              return (
                <Link href={"/app/projects/" + project.id} key={index}>
                  {project.name}
                </Link>
              );
            })}
          </div>
        ) : (
          <p>None</p>
        )}
      </div>
    </div>
  );
}
