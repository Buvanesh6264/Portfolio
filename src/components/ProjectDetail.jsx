import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub, FaLock } from "react-icons/fa";
import "../style/ProjectDetail.css";
import { ProjectScreen } from "./ProjectScreen";
import { projects, getProject } from "../data/projects";

const SITE_TITLE = "Buvanesh M | Full Stack Developer";

const HEADER = 70; // height of the site header, in px

const number = (i) => String(i + 1).padStart(2, "0");

const Items = ({ items, ordered }) => {
  const List = ordered ? "ol" : "ul";
  return (
    <List className="study-items">
      {items.map((item) => (
        <li key={item.title}><strong>{item.title}</strong> {item.text}</li>
      ))}
    </List>
  );
};

// The page's sections. Projects without a workflow or highlights simply have fewer.
const sectionsOf = (project) => {
  const { flow, modules, highlights } = project;
  const facts = [project.type, `${modules.length} modules`, flow && `${flow.length} step workflow`];
  return [
    {
      name: "Overview",
      body: (
        <>
          <p className="study-facts">
            {facts.filter(Boolean).map((fact) => <span key={fact}>{fact}</span>)}
          </p>
          <p>{project.overview}</p>
          {project.contribution && <p><strong>My part:</strong> {project.contribution}</p>}
          <div className="project-technologies">
            {project.technologies.map((tech) => <span key={tech} className="tech-tag">{tech}</span>)}
          </div>
        </>
      ),
    },
    flow && {
      name: "Workflow",
      heading: `${flow[0].title} to ${flow[flow.length - 1].title.toLowerCase()}`,
      body: (
        <>
          <p>{project.problem}</p>
          <div className="study-flow" aria-hidden="true">
            {flow.map((step) => <span key={step.title}>{step.title}</span>)}
          </div>
          <Items items={flow} ordered />
        </>
      ),
    },
    {
      name: "Modules",
      heading: "What it includes",
      body: <Items items={modules} />,
    },
    highlights && {
      name: "Highlights",
      heading: "The interesting parts",
      body: <Items items={highlights} />,
    },
  ].filter(Boolean);
};

// The project's pictures, picked by hand and independent of the text beside them.
// Projects without pictures show one drawn screen instead.
const Monitor = ({ project }) => {
  const [shown, setShown] = useState(0);
  const { images = [] } = project;
  const image = images[shown];
  return (
    <>
      <div className="monitor">
        {image ? (
          <>
            <p className="monitor-label" aria-hidden="true">
              <span>Active screen</span> {number(shown)} {image.title}
            </p>
            <span className="screen">
              <img key={image.src} src={image.src} alt={`${project.title}: ${image.title}`} />
            </span>
          </>
        ) : (
          <ProjectScreen project={project} number={number(projects.indexOf(project))} />
        )}
        <span className="monitor-stand" aria-hidden="true" />
      </div>

      {images.length > 1 && (
        <div className="study-tabs" role="group" aria-label="Project screens">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              className={i === shown ? "active" : ""}
              aria-pressed={i === shown}
              onClick={() => setShown(i)}
            >
              <span>{number(i)}</span> {img.title}
            </button>
          ))}
        </div>
      )}
    </>
  );
};

const CaseStudy = ({ project }) => {
  const sections = sectionsOf(project);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const [active, setActive] = useState(0);
  const storyRef = useRef(null);

  // Page scroll -> which section is being read.
  // A layout effect, so it stops before the page changes and its elements are gone.
  useLayoutEffect(() => {
    const story = storyRef.current;

    const update = () => {
      const read = window.scrollY;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      // Scroll position where the end of the story is on screen; short ones still get some travel.
      const end = read + story.getBoundingClientRect().bottom - window.innerHeight;
      const p = Math.min(1, Math.max(0, read / Math.max(1, Math.min(room, Math.max(end, 200)))));

      // The reading line slides from the top of the window to the bottom, so every section
      // gets its turn. A section counts once its top has passed the line.
      const line = HEADER + (window.innerHeight - HEADER) * p;
      const parts = [...story.children];
      const reached = parts.filter((part) => part.getBoundingClientRect().top <= line).length;
      setActive(Math.max(0, reached - 1));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <article className="study">
      <header className="study-bar">
        <p className="study-crumb">Case study</p>
        <h1>{project.title}</h1>
        <div className="study-links">
          <Link to="/projects" className="btn btn-secondary detail-back">
            <FaArrowLeft /> Back to projects
          </Link>
          {project.website && (
            <a href={project.website} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FaExternalLinkAlt /> Visit website
            </a>
          )}
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FaGithub /> GitHub code
            </a>
          )}
        </div>
      </header>

      <div className="study-columns">
        <div className="study-side">
          <div className="study-stage">
            <Monitor project={project} />
          </div>
        </div>

        <div className="study-story" ref={storyRef}>
          {sections.map((s, i) => (
            <section key={s.name} className={`study-section ${i === active ? "active" : ""}`}>
              <h2><b>{number(i)}</b> {s.name}</h2>
              {s.heading && <h3>{s.heading}</h3>}
              {s.body}
            </section>
          ))}
        </div>
      </div>

      <footer className="study-end">
        {!project.githubLink && project.type === "Client Work" && (
          <p><FaLock /> Private client project, so the code is not public.</p>
        )}
        <Link to={`/projects/${next.slug}`} className="study-next">
          <span>Next project</span>
          <strong>{next.title} <FaArrowRight /></strong>
        </Link>
      </footer>
    </article>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    document.title = project ? `${project.title} | Buvanesh M` : `Project not found | Buvanesh M`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [project]);

  if (!project) {
    return (
      <section className="study-missing">
        <div className="container">
          <h1>Project not found</h1>
          <p>This project does not exist or its link has changed.</p>
          <Link to="/projects" className="btn btn-primary">
            <FaArrowLeft /> All projects
          </Link>
        </div>
      </section>
    );
  }

  // Keyed by slug so the page starts afresh when moving to the next project.
  return <CaseStudy key={project.slug} project={project} />;
};

export default memo(ProjectDetail);
