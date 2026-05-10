import React from "react";
import "../styles/Projects.css";

function Projects() {
  const projectData = [
    {
      title: "Movie Search App",
      description: "React app using OMDB API"
    },
    {
      title: "Recipe Book",
      description: "CRUD Recipe Application"
    },
    {
      title: "Portfolio Website",
      description: "Personal responsive portfolio"
    }
  ];

  return (
    <section id="projects" className="section">
      <h1>Projects</h1>

      <div className="project-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;