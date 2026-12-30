import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../style/Projects.css";
import { FaGithub, FaArrowRight, FaExternalLinkAlt, FaLock } from "react-icons/fa";
import Reveal from "./Reveal";
import { ProjectScreen, ModuleScreen } from "./ProjectScreen";
import { projects, projectTypes } from "../data/projects";
import { sectionOf } from "../data/sections";

const number = (i) => String(i + 1).padStart(2, "0");
const ofType = (type) => (type === "All" ? projects : projects.filter((p) => p.type === type));

// Page scroll spent on each project while the section is pinned, in px.
const STEP = 320;

// With reduced motion, or a screen too short to pin on, projects change only on click.
const STILL = "(prefers-reduced-motion: reduce), (max-height: 460px)";

// Which project the visitor left from, so "All projects" on its page returns to it.
let remembered = { type: "All", index: 0 };

const CaseStudy = ({ project, onOpen }) => (
  <div className="case">
    <div className="case-intro">
      <span className="project-type">{project.type}</span>
      <h3 className="case-title">{project.title}</h3>
      <p className="case-summary">{project.summary}</p>
      <div className="project-technologies">
        {project.technologies.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
      </div>
      <div className="case-facts">
        <span><b>{project.modules.length}</b> modules</span>
        {project.flow && <span><b>{project.flow.length}</b> step workflow</span>}
      </div>
      <div className="case-actions">
        <Link to={`/projects/${project.slug}`} onClick={onOpen} className="btn btn-primary">
          Full case study <FaArrowRight />
        </Link>
        {project.website && (
          <a href={project.website} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FaExternalLinkAlt /> Visit website
          </a>
        )}
        {project.githubLink ? (
          <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FaGithub /> GitHub
          </a>
        ) : (
          project.type === "Client Work" && !project.website && (
            <span className="case-private"><FaLock aria-hidden="true" /> Private client code</span>
          )
        )}
      </div>
    </div>

    <div className="case-more">
      <div className="case-text">
        {project.problem && (
          <div>
            <h4>The problem</h4>
            <p>{project.problem}</p>
          </div>
        )}
        <div>
          <h4>{project.problem ? "The solution" : "Overview"}</h4>
          <p>{project.overview}</p>
        </div>
      </div>
      <ul className="case-modules">
        {project.modules.slice(0, 3).map((m, i) => (
          <li key={m.title}>
            <ModuleScreen title={m.title} variant={i} />
            <h4><b>{number(i)}</b> {m.title}</h4>
            <p>{m.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Projects = () => {
  const { pathname } = useLocation();
  const [type, setType] = useState(remembered.type);
  const [active, setActive] = useState(remembered.index); // the centred project
  const [still, setStill] = useState(() => window.matchMedia(STILL).matches);
  const pinRef = useRef(null); // tall wrapper: its extra height is the scrolling distance
  const stageRef = useRef(null); // the part that stays pinned
  const returnTo = useRef(sectionOf(pathname) === "projects" ? remembered.index : 0);
  const shown = ofType(type);
  const last = shown.length - 1;

  useEffect(() => {
    const mq = window.matchMedia(STILL);
    const update = () => setStill(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const goTo = (index, behavior = "smooth") => {
    if (still) {
      setActive(index);
      return;
    }
    const pinnedAt = parseFloat(getComputedStyle(stageRef.current).top);
    const start = window.scrollY + pinRef.current.getBoundingClientRect().top - pinnedAt;
    window.scrollTo({ top: start + index * STEP, behavior });
  };

  // Runs after ScrollManager has moved to the section.
  useEffect(() => {
    if (returnTo.current) goTo(returnTo.current, "instant");
    returnTo.current = 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Page scroll -> which project is centred. A layout effect, so it stops before the page changes.
  useLayoutEffect(() => {
    if (still) return;
    const pinnedAt = parseFloat(getComputedStyle(stageRef.current).top);
    const update = () => {
      const scrolled = pinnedAt - pinRef.current.getBoundingClientRect().top;
      setActive(Math.min(last, Math.max(0, Math.round(scrolled / STEP))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [still, last]);

  const project = shown[Math.min(active, last)];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">Keep scrolling to go through them one by one</p>
        </Reveal>

        <div className="skill-filters">
          {projectTypes.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              className={`filter-btn ${type === t ? "active" : ""}`}
              onClick={() => {
                setType(t);
                setActive(0);
              }}
            >
              {t}
              <span className="filter-count">{ofType(t).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="film-pin"
        ref={pinRef}
        style={still ? undefined : { "--travel": `${last * STEP + STEP / 2}px` }}
      >
        <div className={`film-stage ${still ? "still" : ""}`} ref={stageRef}>
          <p className="playhead" aria-live="polite">
            {project.title} <span>{active + 1} of {shown.length}</span>
          </p>

          <div className="strip">
            <div className="strip-track" style={{ "--index": active }}>
              {shown.map((p, i) => (
                <button
                  key={p.slug}
                  type="button"
                  className={`frame ${i === active ? "active" : ""}`}
                  aria-current={i === active}
                  onClick={() => goTo(i)}
                  onFocus={(e) => e.target.matches(":focus-visible") && goTo(i)}
                >
                  <ProjectScreen project={p} number={number(projects.indexOf(p))} />
                </button>
              ))}
            </div>
          </div>

          <div className="container">
            <CaseStudy
              key={project.slug}
              project={project}
              onOpen={() => {
                remembered = { type, index: active };
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
