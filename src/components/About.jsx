import "../style/About.css";
import Reveal from "./Reveal";
import Stats from "./Stats";
import { Typed, useTyping } from "./Typed";
import { experienceLabel } from "../data/experience";

// Lines are typed one after another, so each one needs to know where it starts.
const withOffsets = (lines) => {
  let from = 0;
  return lines.map((text) => {
    const line = { text, from };
    from += text.length;
    return line;
  });
};

const bio = [
  `I'm a passionate Full Stack Developer with ${experienceLabel()}+ years of experience in the MERN stack, Next.js, and React Native. I love building innovative and scalable solutions that make a difference.`,
  "My journey in software development began during my engineering studies, and since then I've been constantly learning and improving my skills.",
  "When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.",
];

const sysinfo = [
  ["role", "full-stack developer"],
  ["work", "Knock the Globe"],
  ["exp", `${experienceLabel()}+ years`],
  ["web", "MERN, Next.js"],
  ["mobile", "React Native"],
  ["status", "running"],
];
const terminal = withOffsets(["sysinfo", ...sysinfo.flat()]);

const TERMINAL_LENGTH = terminal.reduce((sum, { text }) => sum + text.length, 0);

const Terminal = () => {
  const [ref, count] = useTyping(TERMINAL_LENGTH);
  const [command, ...cells] = terminal;
  return (
    <div ref={ref}>
      <div className="terminal-bar">
        <span className="terminal-dot" /> buvanesh@dev
      </div>
      <div className="terminal-body">
        <p className="terminal-command">
          <span className="terminal-prompt" aria-hidden="true">$</span> <Typed {...command} count={count} />
        </p>
        <dl>
          {sysinfo.map(([key], i) => (
            <div key={key}>
              <dt><Typed {...cells[i * 2]} count={count} /></dt>
              <dd><Typed {...cells[i * 2 + 1]} count={count} last={i === sysinfo.length - 1} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">A little about who I am and what I do</p>
        </Reveal>
        <div className="about-content">
          <Reveal direction="left" className="about-text">
            {bio.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
          <Reveal className="terminal">
            <Terminal />
          </Reveal>
        </div>
        <Stats />
      </div>
    </section>
  );
};

export default About;
