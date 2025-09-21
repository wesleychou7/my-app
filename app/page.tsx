"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [projects, setProjects] = useState<
    {
      id: string;
      name: string;
      descriptionLong: string;
      descriptionShort: string;
      thumbnail: string;
      rank: number;
    }[]
  >([]);

  useEffect(() => {
    getProjects();
  }, []);

  async function getProjects() {
    const response = await fetch(
      "https://s25-backend-interview.vercel.app/api/projects"
    );

    if (response.ok) {
      const data = await response.json();
      setProjects(data.data);
    }
  }

  async function increaseRank(projectID: string, currentRank: number) {
    if (currentRank === projects.length) return;

    const response = await fetch(
      `https://s25-backend-interview.vercel.app/api/rank/${projectID}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ rank: currentRank + 1 }),
      }
    );

    if (response.ok) {
      getProjects();
    }
  }

  async function decreaseRank(projectID: string, currentRank: number) {
    if (currentRank === 1) return;

    const response = await fetch(
      `https://s25-backend-interview.vercel.app/api/rank/${projectID}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ rank: currentRank - 1 }),
      }
    );

    if (response.ok) {
      getProjects();
    }
  }

  return (
    <div className="">
      {projects.map((project, index) => (
        <div key={project.id} style={{ border: "2px solid black" }}>
          <h1>
            <button>{index + 1}. {project.name}</button>
          </h1>
          <p>{project.descriptionShort}</p>
          <div>{project.rank}</div>
          <button onClick={() => decreaseRank(project.id, project.rank)}>
            Up
          </button>
          <button onClick={() => increaseRank(project.id, project.rank)}>
            Down
          </button>
        </div>
      ))}
    </div>
  );
}
