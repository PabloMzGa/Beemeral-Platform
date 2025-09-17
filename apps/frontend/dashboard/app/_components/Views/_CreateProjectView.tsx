"use client";

import "./_CreateProjectView.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function CreateProjectView() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleDescriptionChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(event.target.value);
  }


  function saveProject() {
    axios
      .post("/api/projects/create-project", {
        name: name,
        description: description,
      })
      .then((response) => {
        console.log(response);
        router.push("/app/projects/" + response.data.project.creatorId);

      });
  }

  return (
    <div className="main-create-project-container">
      <div className="left-column">
        <div className="steps-container">
          <p className="bold">Create a project</p>
          <p className={step === 0 ? "bold" : ""} style={{ marginLeft: "5px" }}>
            1. Name
          </p>
          <p className={step === 1 ? "bold" : ""} style={{ marginLeft: "5px" }}>
            2. Description
          </p>
        </div>
        {step < 1 ? (
          <button onClick={() => setStep(1)}>Next</button>
        ) : (
          <button onClick={saveProject}>Save Project</button>
        )}
      </div>

      <div className="right-column">
        <div className="name-input">
          <input
            placeholder="Enter Project Name"
            type="text"
            value={name}
            onChange={handleNameChange}
          />
        </div>
        {step === 1 ? (
          <div className="description-input">
            <textarea placeholder="Enter Project Description" rows={10} onChange={handleDescriptionChange}/>
          </div>
          
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}
