import { useState } from "react";
import { Link } from "react-router-dom";
import "../style/Projects.css";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import Reveal from "./Reveal";
import Tilt from "./Tilt";
import { projects, projectTypes } from "../data/projects";

// Moves a soft spotlight under the cursor for a hover glow effect.
const handleMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

// The first two projects are featured at half width, the rest sit three per row.
// Cards left over on the last row are widened so the grid has no gap.
const isWide = (index, total) => {
  const leftover = (total - 2) % 3;
  const wideAtEnd = leftover === 2 ? 2 : leftover === 1 ? 4 : 0;
  return index < 2 || index >= total - wideAtEnd;
};

const Projects = () => {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">Click a project to see how it works</p>
        </Reveal>

        <div className="skill-filters">
          {projectTypes.map((type) => (
            <button
              key={type}
              aria-pressed={active === type}
              className={`filter-btn ${active === type ? "active" : ""}`}
              onClick={() => setActive(type)}
            >
              {type}
              <span className="filter-count">
                {type === "All" ? projects.length : projects.filter((p) => p.type === type).length}
              </span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {shown.map((project, index) => (
            <Reveal
              key={`${active}-${project.slug}`}
              delay={(index % 3) * 100}
              className={`project-wrap ${isWide(index, shown.length) ? "wide" : ""}`}
            >
              <Tilt max={5} className="project-tilt">
                <div className="project-card glass" onMouseMove={handleMove}>
                  <div className="project-content">
                    <div className="project-top">
                      <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="project-type">{project.type}</span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.summary}</p>
                    <div className="project-technologies">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-actions">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="project-link project-link-main"
                      aria-label={`View details of ${project.title}`}
                    >
                      View details <FaArrowRight className="arrow" />
                    </Link>
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link project-link-code"
                      >
                        <FaGithub /> Code
                      </a>
                    )}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
