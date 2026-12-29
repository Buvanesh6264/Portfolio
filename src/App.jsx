import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import ProjectDetail from "./components/ProjectDetail";
import ScrollManager from "./components/ScrollManager";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import CursorGlow from "./components/CursorGlow";
import "./App.css";
import "./style/Effects.css";

const SECTIONS = ["home", "about", "skills", "experience", "projects", "contact"];

function App() {
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState("home");
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
    } catch (e) {}
    return true;
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch (e) {}
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);

      if (pathname !== "/") {
        setActiveSection(pathname.startsWith("/projects/") ? "projects" : "");
        return;
      }

      const position = window.scrollY + window.innerHeight / 3;
      let current = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && position >= el.offsetTop) current = id;
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <div className={`app ${loaded ? "loaded" : ""}`}>
      <Loader onDone={() => setLoaded(true)} />
      <CursorGlow />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`back-to-top ${progress > 15 ? "show" : ""}`}
        aria-label="Back to top"
      >
        ↑
      </button>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="bg-blobs" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>
      <Header
        activeSection={activeSection}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="*" element={<ProjectDetail />} />
        </Routes>
      </main>
      {/* after the page, so it scrolls once the sections have their final height */}
      <ScrollManager />
      <Footer />
    </div>
  );
}

export default App;
