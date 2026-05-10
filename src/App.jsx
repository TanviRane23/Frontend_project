import React, { Suspense, lazy } from "react";
import "./App.css";


import Footer from "./Components/Footbar";
import Navbar from "./Components/Navbar";

const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));

function App() {
  return (
    <>
      <Navbar />

      <Suspense fallback={<h2>Loading...</h2>}>
        <About />
        <Projects />
        <Skills />
        <Resume />
        <Contact />
      </Suspense>

      < Footer/>
    </>
  );
}

export default App;