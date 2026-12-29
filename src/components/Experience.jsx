import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "../style/Experience.css";
import { FaExternalLinkAlt, FaChevronDown } from "react-icons/fa";
import Reveal from "./Reveal";
import { jobs } from "../data/experience";

const roles = [...jobs].reverse(); // oldest first, in the order the scroll reveals them

// With reduced motion, or a screen too short to pin the scroll on, it is simply shown open.
const STILL = "(prefers-reduced-motion: reduce), (max-height: 540px)";

// Torn paper edge: x in % along the paper, y as a small notch from the top or bottom.
const TORN = (() => {
  const notch = (i) => (Math.abs(Math.sin(i * 12.9) * 43.7) % 1) * 7;
  const xs = Array.from({ length: 49 }, (_, i) => (i / 48) * 100);
  const top = xs.map((x, i) => `${x.toFixed(2)}% ${notch(i + 1).toFixed(1)}px`);
  const bottom = xs.map((x, i) => `${x.toFixed(2)}% calc(100% - ${notch(i + 70).toFixed(1)}px)`);
  return `polygon(${[...top, ...bottom.reverse()].join(",")})`;
})();

const Roller = ({ className }) => (
  <div className={`roller ${className}`} aria-hidden="true">
    <span className="roller-cap" />
    <span className="roller-body" />
    <span className="roller-cap" />
  </div>
);

const Role = ({ role }) => {
  const [open, setOpen] = useState(role.current);
  return (
    <article className={`role ${role.current ? "now" : ""} ${open ? "open" : ""}`}>
      <div className="role-head">
        <p className="role-top">
          <span className="role-period">{role.duration}</span>
          {role.current && (
            <span className="role-now"><span className="pulse-dot" /> Currently working</span>
          )}
        </p>
        <h3>{role.title}</h3>
        <a href={role.url} target="_blank" rel="noopener noreferrer">
          {role.company} <FaExternalLinkAlt aria-hidden="true" />
        </a>
        <div className="role-tech">
          {role.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
      </div>
      <ul className="role-details">
        {role.description.map((line) => <li key={line}>{line}</li>)}
      </ul>
      {!role.current && (
        <button type="button" className="role-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Hide details" : "View details"} <FaChevronDown aria-hidden="true" />
        </button>
      )}
    </article>
  );
};

const Experience = () => {
  const [still, setStill] = useState(() => window.matchMedia(STILL).matches);
  const pinRef = useRef(null); // tall wrapper: its extra height is the scrolling distance
  const stageRef = useRef(null); // the part that stays pinned
  const windowRef = useRef(null); // visible stretch of paper
  const trackRef = useRef(null); // the whole paper
  const percentRef = useRef(null);
  const reveal = useRef(() => {});

  useEffect(() => {
    const mq = window.matchMedia(STILL);
    const update = () => setStill(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Page scroll -> how far the paper is unrolled. If the paper is longer than the screen
  // (phones), the rest of the scrolling winds it along from right to left.
  // A layout effect, so it stops before the page changes and its elements are gone.
  useLayoutEffect(() => {
    if (still) return;
    const pin = pinRef.current;
    const stage = stageRef.current;
    let full = 0; // widest the visible paper can get
    let extra = 0; // paper that doesn't fit in that width
    let distance = 1; // page scroll that takes it from closed to fully read
    let raf = null;

    const stickyTop = () => parseFloat(getComputedStyle(stage).top) || 0;

    const draw = () => {
      raf = null;
      const p = Math.min(1, Math.max(0, (stickyTop() - pin.getBoundingClientRect().top) / distance));
      const travelled = p * (full + extra);
      stage.style.setProperty("--open", `${Math.min(full, travelled)}px`);
      stage.style.setProperty("--shift", `${Math.max(0, travelled - full)}px`);
      stage.style.setProperty("--p", p);
      stage.classList.toggle("sealed", p < 0.02);
      percentRef.current.textContent = `${Math.round(p * 100)}%`;
    };
    const queue = () => {
      if (raf === null) raf = requestAnimationFrame(draw);
    };
    const measure = () => {
      full = stage.clientWidth - parseFloat(getComputedStyle(stage).getPropertyValue("--roller"));
      stage.style.setProperty("--full", `${full}px`);
      extra = Math.max(0, trackRef.current.offsetWidth - full);
      distance = (full + extra) * 0.8;
      // a little more at the end, so it rests open before the page moves on
      pin.style.height = `${stage.offsetHeight + distance + 150}px`;
      queue();
    };

    // Tabbing to a link that is still rolled up scrolls the page until it shows.
    reveal.current = (target) => {
      const paper = windowRef.current.getBoundingClientRect();
      const box = target.getBoundingClientRect();
      if (box.right <= paper.right && box.left >= paper.left) return;
      const end = box.right - trackRef.current.getBoundingClientRect().left + 30;
      const p = Math.min(1, end / (full + extra));
      window.scrollTo({
        top: window.scrollY + pin.getBoundingClientRect().top - stickyTop() + p * distance,
        behavior: "instant",
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(trackRef.current);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reveal.current = () => {};
      pin.style.height = "";
      stage.classList.remove("sealed");
      ["--open", "--shift", "--p", "--full"].forEach((name) => stage.style.removeProperty(name));
    };
  }, [still]);

  return (
    <section id="experience" className="experience">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">Scroll to unroll my journey so far</p>
        </Reveal>

        <div className="scroll-pin" ref={pinRef}>
          <div className={`scroll-stage ${still ? "still" : ""}`} ref={stageRef}>
            <div className="scroll-row">
              <p className="scroll-hint-line" aria-hidden="true">
                <span className="scroll-mouse" /> Scroll down to unroll
              </p>

              <div
                className="scroll-window"
                ref={windowRef}
                tabIndex={still ? 0 : undefined}
                onFocus={(e) => reveal.current(e.target)}
              >
                <div className="scroll-track" ref={trackRef}>
                  <div className="scroll-paper" style={{ clipPath: TORN }} aria-hidden="true" />
                  <Role role={roles[0]} />
                  {roles.slice(1).map((role) => (
                    <div className="scroll-next" key={role.company}>
                      <div className="scroll-link" aria-hidden="true">
                        <svg viewBox="-50 -50 100 100">
                          <rect x="-29" y="-29" width="58" height="58" />
                          <rect x="-29" y="-29" width="58" height="58" transform="rotate(45)" />
                          <circle r="24" />
                          {[0, 120, 240].map((deg) => (
                            <path
                              key={deg}
                              d="M0 -17A7 7 0 1 1 -5 -5C1 -5 3 -9 0 -17Z"
                              transform={`rotate(${deg})`}
                            />
                          ))}
                        </svg>
                      </div>
                      <Role role={role} />
                    </div>
                  ))}
                </div>
              </div>

              <Roller className="roller-left" />
              <Roller className="roller-right" />
              <svg className="scroll-seal" viewBox="-50 -50 100 100" aria-hidden="true">
                <path d="M0 -44C10 -48 16 -40 24 -38C34 -36 36 -28 39 -20C46 -12 43 -4 44 4C44 14 38 18 35 26C30 36 22 36 14 41C6 46 -4 45 -12 42C-22 41 -28 35 -34 27C-42 20 -42 12 -44 2C-46 -8 -41 -14 -37 -22C-34 -32 -26 -35 -17 -39C-11 -44 -6 -42 0 -44Z" />
                <circle r="29" />
                {[0, 120, 240].map((deg) => (
                  <path
                    key={deg}
                    className="mark"
                    d="M0 -20A8 8 0 1 1 -6 -6C1 -6 4 -11 0 -20Z"
                    transform={`rotate(${deg})`}
                  />
                ))}
              </svg>
            </div>

            <div className="scroll-progress-row" aria-hidden="true">
              Unrolled <span ref={percentRef} className="scroll-percent">0%</span>
              <span className="scroll-bar"><span /></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
