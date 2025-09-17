"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAssetUpdateTrigger } from "@/app/_modules/AssetUpdateTriggerProvider";
import axios from "axios";
import { User, } from "@prisma/client";
import FileCard from "@/app/_components/Elements/_FileCard";
import { AssetType } from "@prisma/client";
import "./ProjectPage.css";

import FilesLoop from "@/app/_components/Elements/_FilesLoop"

interface ProjectData {
  name: string;
  description: string;
  id: number;
  users?: User[] | null;
  assets?: FileInfo[] | null;
  assetCount: number;
}
interface FileInfo {
  name: string;
  author: string;
  imgSrc: string;
  assetId: string;
  assetType: AssetType;
  debugId?: string;
}

export default function Page({ params }: { params: { projectId: string } }) {
  const [projectNavState, setProjectNavState] = useState(0);
  const { assetUpdateTrigger } = useAssetUpdateTrigger();
  const router = useRouter();
  const [locale, setLocale] = useState("default");
  const [projectDataState, setProjectDataState] = useState<ProjectData>({
    name: "",
    description: "",
    id: 0,
    users: null,
    assets: null,
    assetCount: 0,
  });

  // const [currentAssetId, setCurrentAssetId] = useState<string>("");
  const [currentAssetInfo, setCurrentAssetInfo] = useState<FileInfo>();
  useEffect(() => {
    setLocale(navigator.language);
  }, []);

  useEffect(() => {
    setTimeout(async () => {
      getProjectData(params.projectId);
    }, 1000);
  }, [assetUpdateTrigger]);

  async function getProjectData(projectId: string) {
    try {
      const response = await axios.get("/api/projects/get-project", {
        params: { id: params.projectId },
      });

      if (response.status !== 200) {
        console.log("Error retrieving project data");
        //setNavPageIndexState(0);
        router.push("/");
      }

      setProjectDataState(response.data.project);
    } catch (error) {
      console.log("Error retrieving project data");
      //setNavPageIndexState(0);
      router.push("/");
    }
  }
  return (
    <div className="main-project-container">
      <ProjectNavBar
        projectNavState={projectNavState}
        setProjectNavState={setProjectNavState}
        projectDataState={projectDataState}
      />
      {projectNavState == 0 ? (
        projectDataState.id == 0 ? (
          <></>
        ) : (
          <Overview
            projectDataState={projectDataState}
            setProjectNavState={setProjectNavState}
            setCurrentAssetInfo={setCurrentAssetInfo}
            locale={locale}
          />
        )
      ) : (
        <FilesLoop startAsset={currentAssetInfo} />
      )}
    </div>
  );
}

function ProjectNavBar({
  projectNavState,
  setProjectNavState,
  projectDataState,
}: {
  projectNavState: number;
  setProjectNavState: Function;
  projectDataState: ProjectData;
}) {
  return (
    <div className="project-navbar white-background">
      <div>{projectDataState?.name}</div>
      <div className="project-navbar-buttons-container">
        <button
          className={
            projectNavState == 0
              ? "project-navbar-button-active"
              : "project-navbar-button-inactive"
          }
          onClick={() => setProjectNavState(0)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="14"
            viewBox="0 0 16 14"
            fill="none"
          >
            <path
              d="M0 0.750004C0 0.551092 0.0790176 0.360327 0.21967 0.219674C0.360322 0.0790221 0.551088 4.41807e-06 0.75 4.41807e-06H5.003C6.23 4.41807e-06 7.32 0.590004 8.003 1.501C8.35212 1.03428 8.80542 0.655528 9.32677 0.394936C9.84813 0.134344 10.4231 -0.000891039 11.006 4.41807e-06H15.251C15.4499 4.41807e-06 15.6407 0.0790221 15.7813 0.219674C15.922 0.360327 16.001 0.551092 16.001 0.750004V11.25C16.001 11.4489 15.922 11.6397 15.7813 11.7803C15.6407 11.921 15.4499 12 15.251 12H10.744C10.4485 12 10.1559 12.0582 9.88296 12.1713C9.60997 12.2843 9.36193 12.4501 9.153 12.659L8.531 13.28C8.39038 13.4205 8.19975 13.4993 8.001 13.4993C7.80225 13.4993 7.61163 13.4205 7.471 13.28L6.849 12.659C6.64007 12.4501 6.39203 12.2843 6.11904 12.1713C5.84606 12.0582 5.55347 12 5.258 12H0.75C0.551088 12 0.360322 11.921 0.21967 11.7803C0.0790176 11.6397 0 11.4489 0 11.25L0 0.750004ZM7.251 11.074L7.255 6.001L7.253 3.748C7.25247 3.15161 7.01518 2.57983 6.59328 2.15831C6.17138 1.73678 5.59939 1.5 5.003 1.5H1.5V10.5H5.257C5.96243 10.5 6.65355 10.6989 7.251 11.074ZM8.755 3.75L8.751 11.072C9.34813 10.6981 10.0385 10.4999 10.743 10.5H14.5V1.5H11.005C10.4083 1.5 9.83597 1.73706 9.41401 2.15901C8.99205 2.58097 8.755 3.15327 8.755 3.75Z"
              fill="#8B949E"
            />
          </svg>
          Overview
        </button>
        <button
          className={
            projectNavState == 1
              ? "project-navbar-button-active"
              : "project-navbar-button-inactive"
          }
          onClick={() => setProjectNavState(1)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M7.32812 0.117188C7.7625 -0.0390625 8.2375 -0.0390625 8.675 0.117188L14.675 2.26094C15.4688 2.54531 16 3.29844 16 4.14531V11.7328C16 12.5766 15.4688 13.3328 14.6719 13.6172L8.67188 15.7609C8.2375 15.9172 7.7625 15.9172 7.325 15.7609L1.325 13.6172C0.53125 13.3328 0 12.5797 0 11.7328V4.14531C0 3.30156 0.53125 2.54531 1.32812 2.26094L7.32812 0.117188ZM8 2.00156L2.57188 3.93906L8 5.87656L13.4281 3.93906L8 2.00156ZM9 13.5203L14 11.7359V5.86094L9 7.64531V13.5203Z"
              fill="#8B949E"
            />
          </svg>
          Files
          <div className="project-navbar-chip">
            {projectDataState?.assetCount ?? 0}
          </div>
        </button>
      </div>
    </div>
  );
}

function Overview({
  projectDataState,
  setProjectNavState,
  setCurrentAssetInfo,
  locale,
}: {
  projectDataState: ProjectData;
  setProjectNavState: Function;
  setCurrentAssetInfo: Function;
  locale: string;
}) {
  function ViewFile(asset: FileInfo) {
    setProjectNavState(1);
    setCurrentAssetInfo({ asset });
    //setCurrentAssetId(assetId);
  }

  return (
    <div>
      <div className="project-info-container">
        <div className="project-info-container-description white-background">
          {projectDataState?.description}
        </div>
        <div className="info-container white-background">
          <span style={{ color: "black" }}>
            {projectDataState?.assetCount ?? 0}
          </span>{" "}
          files uploaded in this project
        </div>
      </div>
      <div>
        <p className="last-upload-title">Last Files Uploaded</p>
        <div className="last-files-uploaded-container">
          {projectDataState?.assets?.slice(0, 5).map((file, index) => (
            <div key={index} style={{ maxHeight: "480px" }}>
              {
                <FileCard
                  name={file.name}
                  author={file.author}
                  imgSrc={file.imgSrc}
                  assetId={file.assetId}
                  handleClick={() => ViewFile(file)}
                  assetType={file.assetType}
                  debugId={file.assetId}
                />
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

