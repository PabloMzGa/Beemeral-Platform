import ProjectCard from "@/app/_components/Elements/_ProjectCard";
import { headers } from "next/headers";

import "./_ProjectsLoopView.css";
import { Center } from "@mantine/core";

interface PreparedProject {
  id: number;
  name: string;
  description: string;
  creatorId: number;
  creatorUsername: string;
}

export default async function ProjectsLoopView() {
  const url =
    process.env.NEXTAUTH_URL + "/api/projects/get-all-projects";

  const response = await fetch(url, {
    headers: headers(),
  });

  const responseJson = await response.json();

  console.log(responseJson);

  const projects: PreparedProject[] = responseJson.projects;

  console.log(projects)

  return (
    <div style={{ paddingTop: "3%" }}>
      <div className="grid-container">
        {!projects ?

          <div style={{ position: "relative", minWidth: "78vw", minHeight: "75vh" }}>
            <Center h={800}>
              <h1>No projects here, create one!</h1>
            </Center>
          </div>

          : null}
        {projects && projects.length > 0 &&
          projects.map((project, index) => (
            <div key={index}>
              <ProjectCard
                title={project.name}
                subtitle={"By " + project.creatorUsername}
                description={project.description}
                projectID={project.id}
              />
            </div>
          ))}
      </div>
    </div>
  );
}
