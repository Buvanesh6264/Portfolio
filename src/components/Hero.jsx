import "../style/Hero.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaDownload, FaArrowDown } from "react-icons/fa";
import resume from "../assets/Buvanesh.pdf";
import Particles from "./Particles";
import FlipPortrait from "./FlipPortrait";

import { experienceLabel } from "../data/experience";

const NAME = "BUVANESH\u00a0M".split(""); // a no-break space, so the gap keeps its width

const subtitles = ["Full Stack", "MERN Stack", "Next.js", "React Native"];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = subtitles[index];

    if (!deleting && subIndex === word.length) {
      const pause = setTimeout(() => setDeleting(true), 1200);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % subtitles.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (deleting ? -1 : 1)),
      deleting ? 45 : 110
    );
    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  return (
    <section id="home" className="hero">
      <Particles />
      <div className="container hero-stage">
        <h1 className="hero-title" aria-label="Hi, I'm Buvanesh M">
          <span className="hero-hi anim" style={{ "--d": "0.25s" }} aria-hidden="true">Hi, I'm</span>
          <span className="gradient-text hero-name" aria-hidden="true">
            {NAME.map((ch, i) => (
              <span key={i} className="letter" style={{ "--i": i }}>{ch}</span>
            ))}
          </span>
        </h1>

        <div className="hero-figure anim-zoom" style={{ "--d": "0.4s" }}>
          <span className="hero-disc" />
          <span className="ring ring-1" />
          <span className="ring ring-2" />
          <FlipPortrait />
          <span className="hero-role anim" style={{ "--d": "0.9s" }} aria-hidden="true">DEVELOPER</span>
        </div>

        <div className="hero-left">
          <h2 className="hero-subtitle anim" style={{ "--d": "0.55s" }}>
            I'm into
            <span className="typed-line">
              <span className="typed">{subtitles[index].substring(0, subIndex)}</span>
              <span className="cursor" />
            </span>
          </h2>
          <div className="hero-socials anim" style={{ "--d": "0.85s" }}>
            <a href="https://www.linkedin.com/in/buvanesh-m-3a976b212" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://github.com/Buvanesh6264" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>

        <div className="hero-right">
          <p className="hero-description anim" style={{ "--d": "0.7s" }}>
            Full Stack Developer with {experienceLabel()}+ years of hands-on experience building
            scalable, secure, and user-friendly web and mobile applications.
          </p>
          <div className="hero-actions anim" style={{ "--d": "0.85s" }}>
            <Link to="/contact" className="btn btn-primary">Contact Me</Link>
            <Link to="/projects" className="btn btn-secondary">View Projects</Link>
            <a href={resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FaDownload /> Resume
            </a>
          </div>
        </div>
      </div>
      <Link to="/about" className="scroll-hint" aria-label="Scroll down">
        <FaArrowDown />
      </Link>
    </section>
  );
};

export default Hero;
