import React, { useState, useEffect, Suspense, lazy } from "react";
import Preloader from "./components/Pre";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssistant";
import CursorGlow from "./components/CursorGlow";
import { ThemeProvider } from "./context/ThemeContext";
import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = lazy(() => import("./components/Home/Home"));
const About = lazy(() => import("./components/About/About"));
const Projects = lazy(() => import("./components/Projects/Projects"));
const Resume = lazy(() => import("./components/Resume/ResumeNew"));
const Contact = lazy(() => import("./components/Contact/Contact"));

function App() {
  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <Preloader load={load} />
      <CursorGlow />
      <div className="App" id={load ? "no-scroll" : "scroll"}>
        <Navbar />

        <Suspense fallback={<Preloader load={true} />}>
          <div id="home">
            <Home />
          </div>
          <hr className="section-divider" />
          <div id="about">
            <About />
          </div>
          <hr className="section-divider" />
          <div id="project">
            <Projects />
          </div>
          <hr className="section-divider" />
          <div id="resume">
            <Resume />
          </div>
          <hr className="section-divider" />
          <div id="contact">
            <Contact />
          </div>
        </Suspense>
        <AIAssistant />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;

