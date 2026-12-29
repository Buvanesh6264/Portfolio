import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaGithub, FaLock } from "react-icons/fa";
import "../style/ProjectDetail.css";
import Reveal from "./Reveal";
import { projects, getProject } from "../data/projects";

const SITE_TITLE = "Buvanesh M | Full Stack Developer";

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
      <section className="detail detail-missing">
        <div className="container">
          <h1 className="detail-title">Project not found</h1>
          <p className="detail-lead">This project does not exist or its link has changed.</p>
          <Link to="/#projects" className="btn btn-primary">
            <FaArrowLeft /> All projects
          </Link>
        </div>
      </section>
    );
  }

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  // Keyed by slug so the entrance animations replay when moving to the next project.
  return (
    <article className="detail" key={project.slug}>
      <div className="container">
        <Link to="/#projects" className="detail-back">
          <FaArrowLeft /> All projects
        </Link>

        <header className="detail-header anim" style={{ "--d": "0.1s" }}>
          <span className="project-type">{project.type}</span>
          <h1 className="detail-title gradient-text">{project.title}</h1>
          <p className="detail-lead">{project.overview}</p>
          <div className="project-technologies">
            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
          {project.githubLink ? (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FaGithub /> View code on GitHub
            </a>
          ) : (
            project.type === "Client Work" && (
              <p className="detail-private">
                <FaLock /> Private client project, so the code is not public.
              </p>
            )
          )}
        </header>

        {project.problem && (
          <Reveal className="detail-problem glass">
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </Reveal>
        )}

        {project.flow && (
          <section className="detail-section">
            <Reveal><h2>How it works</h2></Reveal>
            <ol className="flow">
              {project.flow.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 90} className="flow-step">
                  <span className="flow-dot">{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </section>
        )}

        <section className="detail-section">
          <Reveal><h2>What it includes</h2></Reveal>
          <div className="detail-grid">
            {project.modules.map((m, i) => (
              <Reveal key={m.title} delay={(i % 3) * 90} className="detail-card glass">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {project.highlights && (
          <section className="detail-section">
            <Reveal><h2>The interesting parts</h2></Reveal>
            <div className="highlights">
              {project.highlights.map((h) => (
                <Reveal key={h.title} className="highlight">
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {project.contribution && (
          <Reveal className="detail-problem glass">
            <h2>My part</h2>
            <p>{project.contribution}</p>
          </Reveal>
        )}

        <Link to={`/projects/${next.slug}`} className="detail-next glass">
          <span>Next project</span>
          <strong>{next.title} <FaArrowRight /></strong>
        </Link>
      </div>
    </article>
  );
};

export default ProjectDetail;
