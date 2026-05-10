import React from "react";
import "../styles/Resume.css";

function Resume() {
  return (
    <section id="resume" className="section">
      <h1>Resume</h1>

      <a href="/resume.pdf" download className="btn">
        Download Resume
      </a>
    </section>
  );
}

export default Resume;