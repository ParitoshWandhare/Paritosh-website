import { useState } from "react";
import useCustomCursor from "./hooks/useCustomCursor";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useCustomCursor();

  return (
    <>
      <div className="scan-overlay" />
      <LoadingScreen onComplete={() => setLoaded(true)} />
      {loaded && (
        <div className="min-h-screen" style={{ background: "var(--bg-void)" }}>
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
