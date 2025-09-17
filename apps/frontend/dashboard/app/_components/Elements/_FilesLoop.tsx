//TODO: Comprobar bug que salta sobre que la propiedad "height" es Nan
//Ocurre sólo en la primera carga, así que puede que sea algo del cache de CSS


"use client";

import FileCard from "@/app/_components/Elements/_FileCard";
import QuickView from "@/app/_components/Elements/AssetDiagnoser/_QuickView";

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  useAssetUpdateTrigger,
  AssetUpdateEnum,
} from "@/app/_modules/AssetUpdateTriggerProvider";
import { AssetType } from "@prisma/client";
import { usePathname } from "next/navigation";
import { FixedSizeGrid as Grid } from "react-window";
import InfiniteLoader from "react-window-infinite-loader";

import "./_FilesLoop.css";

import { Center, Container } from "@mantine/core";

interface FileInfo {
  name: string;
  author: string;
  imgSrc: string;
  assetId: string;
  assetType: AssetType;
  debugId?: string;
}


//TODO: Que el número de columnas cambie con el tamaño de la ventana y el zoom.
export default function FilesLoop({
  startAsset,
}: {
  startAsset?: any | null | undefined;
}) {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const { assetUpdateTrigger, setAssetUpdateTrigger } = useAssetUpdateTrigger();
  const [currentAsset, setCurrentAsset] = useState<FileInfo>();
  const [chunkIndex, setChunkIndex] = useState(0);
  const [containerSize, setContainerSize] = useState({ height: 0, width: 0 });
  const mainContainerRef = useRef<HTMLDivElement | null>(null);
  const loopContainerRef = useRef<HTMLDivElement | null>(null);
  const [firstLoadReady, setFirstLoadReady] = useState(false);
  const [columns, setColumns] = useState(0);
  const [gridRightAdjust, setGridRightAdjust] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  let itemCount = files.length / columns;
  const lateralPadding = 95;
  const columnWidth = 250;
  let columnsVar = 0; //Esta variable sirve para tener rápidamente el valor de cuantas columnas hay en el grid
  //y evitar los problemas de asincronía de React con los estados.

  const currentPath = usePathname();



  //INITAL LAOAD
  let controlFirstLoad1 = true;
  useEffect(() => {
    if (
      currentPath == "/projects" ||
      currentPath == "/files"
      ) {
        
        if (!firstLoadReady && controlFirstLoad1) {
        console.log("Doing first load")
        setFirstLoadReady(true);
        if (mainContainerRef.current) {
          setContainerSize({
            height: mainContainerRef.current.offsetHeight,
            width: mainContainerRef.current.offsetWidth,
          });
        }
        if (mainContainerRef.current) {
          const availableWidth =
            mainContainerRef.current.offsetWidth - lateralPadding * 2;
          const columns = Math.floor(availableWidth / columnWidth);
          setColumns(columns);
          columnsVar = columns;
        }
        loadMoreItems();
        controlFirstLoad1 = false;
      }
      if (startAsset) {
        console.log(startAsset);
        ViewFile(startAsset.asset);
      }
    }
  }, [currentPath]);

  useEffect(() => {
    if (loopContainerRef.current && firstLoadReady) {
      const availableWidth =
        loopContainerRef.current.offsetWidth - lateralPadding * 2;
      const columns = Math.floor(availableWidth / columnWidth);
      setColumns(columns);
      columnsVar = columns;
    }
  }, [currentAsset]);

  //Bloqueo del scroll hasta la primera carga para evitar problemas
  useEffect(() => {
    // Select the first element with the class "_filesLoopsView"
    const element = document.querySelector("._filesLoopsView") as HTMLElement;
    if (!element) return;
    // Change a CSS property
    if (!firstLoadReady) {
      element.style.overflow = "hidden";
    } else {
      element.style.overflow = "auto";
    }
  }, [firstLoadReady]);

  useEffect(() => {
    if (
      files.length > 0 &&
      assetUpdateTrigger.updateType == AssetUpdateEnum.UPLOAD
    ) {
      getLastItem();
      setAssetUpdateTrigger({
        trigge: assetUpdateTrigger.trigger,
        updateType: AssetUpdateEnum.NULL,
      });
    } else if (assetUpdateTrigger.updateType == AssetUpdateEnum.DELETE) {
      console.log(files.length);
      setAssetUpdateTrigger({
        trigger: assetUpdateTrigger.trigger,
        updateType: AssetUpdateEnum.NULL,
      });
      ExitViewFile();
    }
  }, [assetUpdateTrigger]);

  function ViewFile(asset: FileInfo) {
    setCurrentAsset(asset);
    setGridRightAdjust(510);
  }

  function ExitViewFile() {
    setCurrentAsset(undefined);
    setGridRightAdjust(0);
  }

  const loadMoreItems = async () => {
    if (isLoading) return;
    // Fetch the next set of data from the backend
    setIsLoading(true);
    let response: any = null;
    if (currentPath == "/projects") {
      const projectId = currentPath.split("/")[3];
      if (projectId == null) {
        console.log("No project ID");
        return;
      }
      response = await axios.get("/api/projects/get-project-assets", {
        params: { skipIndex: chunkIndex, projectID: projectId },
      });

    } else if (currentPath == "/files") {
      response = await axios.get("/api/assets/get-assets", {
        params: { skipIndex: chunkIndex, take: columnsVar * 5 },
      });
      console.log(response)
    } else {
      return;
    }

    if (response.data.assets.length === 0) {
      return;
    }
    console.log(
      "Loaded from " +
      chunkIndex +
      " to " +
      (chunkIndex + response.data.assets.length) +
      " items"
    );
    setChunkIndex(chunkIndex + response.data.assets.length);

    const nextSetOfFiles = Array.from(response.data.assets) as FileInfo[];

    // Limpiamos los empties
    let newFiles = files.filter((file) => file.name !== "");
    setFiles(newFiles);

    if (response.data.assets.length > 0 && columnsVar > 0) {
      // Añaaimos una fila de empties para que siempre se pueda hacer una fila partcial.
      //TODO: Lo suyo sería que se añadiese dinámicamente cuantos hacen falta para que no haya una
      //fila "fantasma" al final. Pero por ahora vale como está.
      for (let i = 0; i < columnsVar; i++) {
        console.log("Adding empty");
        nextSetOfFiles.push({
          name: "",
          author: "",
          imgSrc: "",
          assetId: "",
          assetType: AssetType.IMAGE,
        });
      }
    }

    // Append the new data to the existing data
    setFiles((prevFiles) => [...prevFiles, ...nextSetOfFiles]);
    setIsLoading(false);
  };

  async function getLastItem() {
    console.log("Getting last item");
    const response = await axios.get("/api/assets/get-assets", {
      params: { skipIndex: 0, take: 1 },
    });
    setFiles((prevFiles) => [
      ...(Array.from(response.data.assets) as FileInfo[]),
      ...prevFiles,
    ]);
  }

  const isItemLoaded = (index: number) => {
    return !!files[index * columns];
  };

  return (
    <div
      id="FilesLoopContainer"
      className="main-files-loop-container"
      ref={mainContainerRef}
    >
      <div
        ref={loopContainerRef}
        style={{
          paddingTop: "50px",
          paddingLeft: lateralPadding,
        }}
      >
        {files.length === 0 ?

          <div style={{ position: "relative", minWidth: "78vw", minHeight: "75vh" }}>
            <Center h={800}>
              <h1>No items here, upload some files!</h1>
            </Center>
          </div>

          : null}
        <InfiniteLoader
          isItemLoaded={isItemLoaded}
          itemCount={files.length}
          loadMoreItems={loadMoreItems}
        >
          {({ onItemsRendered, ref }) => (
            <Grid
              className="_filesLoopsView"
              columnCount={columns} // set this to the number of items you want in a row
              columnWidth={columnWidth} // adjust this as needed
              height={containerSize.height - 50} // adjust this as needed
              rowCount={itemCount}
              rowHeight={280} // adjust this as needed
              width={containerSize.width - lateralPadding - gridRightAdjust} // adjust this as needed
              ref={ref}
              onItemsRendered={(gridProps) => {
                onItemsRendered({
                  overscanStartIndex: gridProps.visibleRowStartIndex,
                  overscanStopIndex: gridProps.visibleRowStopIndex,
                  visibleStartIndex: gridProps.visibleRowStartIndex,
                  visibleStopIndex: gridProps.visibleRowStopIndex,
                });
              }}
            >
              {({ columnIndex, rowIndex, style }) => {
                let index = rowIndex * columns + columnIndex;
                let file = files[index];

                return (
                  <div style={style}>
                    {index > files.length - 1 ? null : file ? (
                      file.name !== "" ? (
                        <FileCard
                          name={file.name}
                          author={file.author}
                          imgSrc={file.imgSrc}
                          assetId={file.assetId}
                          handleClick={() => ViewFile(file)}
                          assetType={file.assetType}
                          debugId={file.assetId}
                          currentAssetId={currentAsset?.assetId}
                        />
                      ) : (
                        <div id="Empty" />
                      )
                    ) : (
                      <FileCard
                        name="Loading..."
                        author="Loading..."
                        imgSrc=""
                        assetId=""
                        handleClick={() => { }}
                        assetType="IMAGE"
                      />
                    )}
                  </div>
                );
              }}
            </Grid>
          )}
        </InfiniteLoader>
      </div>


      {currentAsset !== undefined ? (
        <QuickView
          assetId={currentAsset.assetId}
          exit_function={ExitViewFile}
          assetType={currentAsset.assetType}
          files={files}
          setFiles={setFiles}
        />
      ) : (
        <></>
      )}
    </div>
  );
}
