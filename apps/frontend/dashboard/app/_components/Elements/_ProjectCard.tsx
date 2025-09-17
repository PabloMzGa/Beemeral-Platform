"use client";
import React, { useState, useEffect } from "react";
import "./_ProjectCard.css";
import { useRouter } from "next/navigation";

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string;
  projectID: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  subtitle,
  description,
  projectID,
}) => {
  const [projectIDState, setProjectIdState] = useState(0);

  useEffect(() => {
    // This code will run once, after the first render
    setProjectIdState(projectID);
  }, []); // Note the empty dependency array

  const router = useRouter();

  function handleClick(){
    router.push("/app/projects/" + projectIDState, {scroll: false});  
  }

  return (
    <div className="project-card-container">
      <div className="project-card-text-container">
        <h2>{title}</h2>
        <h3>{subtitle}</h3>
        <p>{description}</p>
      </div>
      <div className="button-container">
        {/*<a href={"/app/projects/" + projectIDState}>View Project</a>*/}
        <button onClick={handleClick}>View Project</button>
      </div>
    </div>
  );
};

export default ProjectCard;
