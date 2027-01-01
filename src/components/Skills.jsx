import { useEffect, useMemo, useRef, useState } from "react";
import "../style/Skills.css";
import { FaLaptopCode, FaCogs, FaDatabase, FaCloud, FaWrench, FaBrain } from "react-icons/fa";
import Reveal from "./Reveal";
import SharinganEye from "./SharinganEye";
import { skills, categories } from "../data/skills";

const GROUP_ICONS = {
  Frontend: FaLaptopCode,
  Backend: FaCogs,
  Database: FaDatabase,
  Hosting: FaCloud,
  Tools: FaWrench,
  "AI Tools": FaBrain,
};

const GROUPS = categories
  .filter((name) => name !== "All")
  .map((name) => ({ name, items: skills.filter((s) => s.category === name) }));

// If the visitor doesn't click, the orbit opens by itself after this long on screen.
const AUTO_OPEN_MS = 2200;

// Sizes are in design units; CSS turns them into a share of the stage width (cqw),
// so the whole figure scales together.
const WIDE = { w: 1100, h: 900, idle: 262, ring: 185 };
const COMPACT = { w: 350, h: 480, idle: 112, ring: 78 };

const rad = (deg) => (deg * Math.PI) / 180;
const at = (deg, a, b = a) => ({ x: Math.cos(rad(deg)) * a, y: Math.sin(rad(deg)) * b });

const buildLayout = (compact) => {
  const size = compact ? COMPACT : WIDE;
  const idleAngle = (g) => -90 + ((g - 0.5) * 360) / GROUPS.length;

  if (compact) {
    // One category at a time: its skills spread around the full outer ring.
    return {
      size,
      groups: GROUPS.map((group, g) => ({
        ...group,
        idle: at(idleAngle(g), size.idle),
        open: at(idleAngle(g), size.ring),
        items: group.items.map((skill, i) => ({
          skill,
          ...at(-90 + (i * 360) / group.items.length, 138, 200),
        })),
      })),
    };
  }

  // Every skill at once: each category owns a slice of the ring that matches its
  // size, and its skills alternate between an inner and an outer orbit.
  const gap = 1;
  const unit = 360 / (skills.length + gap * GROUPS.length);
  let cursor = -130 - ((GROUPS[0].items.length + gap) * unit) / 2;
  return {
    size,
    groups: GROUPS.map((group, g) => {
      const span = (group.items.length + gap) * unit;
      const start = cursor;
      cursor += span;
      return {
        ...group,
        idle: at(idleAngle(g), size.idle),
        open: at(start + span / 2, size.ring),
        items: group.items.map((skill, i) => {
          const angle = start + (i + (1 + gap) / 2) * unit;
          return { skill, ...(i % 2 ? at(angle, 498, 400) : at(angle, 372, 302)) };
        }),
      };
    }),
  };
};

const useCompact = () => {
  const query = "(max-width: 1000px)";
  const [compact, setCompact] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setCompact(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return compact;
};

const Skills = () => {
  const compact = useCompact();
  const { size, groups } = useMemo(() => buildLayout(compact), [compact]);
  const [origin, setOrigin] = useState(null); // category that started the reveal; null = idle
  const [focus, setFocus] = useState(null); // wide layout only: category being highlighted
  const [burst, setBurst] = useState(0); // replays the sparks and shockwave
  const stageRef = useRef(null);
  const viewRef = useRef(null);
  const spinRef = useRef(null);
  const touched = useRef(false);
  const autoOpenedAt = useRef(-Infinity);
  const [onScreen, setOnScreen] = useState(false);
  const isOpen = origin !== null;

  const ignite = (g) => {
    setOrigin(g);
    setBurst((n) => n + 1);
  };

  // Bring the whole orbit and its caption on screen, clear of the header (scroll-padding-top).
  const showAll = () => {
    const view = viewRef.current;
    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const fits = view.offsetHeight <= window.innerHeight - header;
    view.scrollIntoView({ block: fits ? "center" : "start" });
  };

  // A click meant to open the orbit can land just after it opened by itself;
  // it shouldn't close it again.
  const justAutoOpened = () => performance.now() - autoOpenedAt.current < 1000;

  const pick = (g) => {
    touched.current = true;
    if (isOpen && compact && origin === g && !justAutoOpened()) {
      setOrigin(null);
      return;
    }
    showAll();
    if (!isOpen || compact) {
      if (origin !== g) ignite(g);
    } else {
      setFocus(focus === g ? null : g);
    }
  };

  const toggleCore = () => {
    touched.current = true;
    setFocus(null);
    if (isOpen && !justAutoOpened()) {
      setOrigin(null);
      return;
    }
    showAll();
    if (!isOpen) ignite(0);
  };

  // Open on its own once the visitor has stopped on this section.
  useEffect(() => {
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry.isIntersecting || touched.current) return;
        const openWhenReady = () => {
          if (touched.current) return;
          if (document.querySelector(".loader")) {
            timer = setTimeout(openWhenReady, AUTO_OPEN_MS); // still behind the intro
            return;
          }
          touched.current = true;
          autoOpenedAt.current = performance.now();
          ignite(0);
        };
        timer = setTimeout(openWhenReady, AUTO_OPEN_MS);
      },
      { threshold: 0.45 }
    );
    observer.observe(stageRef.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Nothing keeps animating while the orbit is scrolled out of view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  // Each ignition spins the eye up, then lets it settle to idle speed.
  useEffect(() => {
    const spin = spinRef.current?.getAnimations?.()[0];
    if (!burst || !spin) return;
    const start = performance.now();
    let raf;
    const slow = (now) => {
      const p = Math.min(1, (now - start) / 1400);
      spin.playbackRate = 1 + 13 * (1 - p) ** 2;
      if (p < 1) raf = requestAnimationFrame(slow);
    };
    raf = requestAnimationFrame(slow);
    return () => {
      cancelAnimationFrame(raf);
      spin.playbackRate = 1;
    };
  }, [burst]);

  const pos = ({ x, y }) => ({ "--x": (x / size.w) * 100, "--y": (y / size.w) * 100 });

  // The clicked category unravels first, the others follow around the ring.
  const delayOf = (g, i) => {
    if (!isOpen) return 0;
    const order = (g - origin + groups.length) % groups.length;
    return order === 0 ? 0.2 + i * 0.05 : 0.6 + order * 0.14 + i * 0.04;
  };

  // Named under the orbit, since the category circles only show icons.
  const current = isOpen ? groups[focus ?? (compact ? origin : -1)] : null;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <Reveal>
          <h2 className="section-title">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            Pick a category to release its skills, or press the centre to close them
          </p>
        </Reveal>

        <div ref={viewRef}>
        <div
          ref={stageRef}
          className={`orbit ${compact ? "compact" : ""} ${isOpen ? "open" : ""} ${
            onScreen ? "" : "away"
          }`}
          style={{ aspectRatio: `${size.w} / ${size.h}` }}
        >
          <div
            className="orbit-ring"
            style={{
              "--d": `${((size.ring * 2) / size.w) * 100}cqw`,
              "--ring": isOpen ? 1 : size.idle / size.ring,
            }}
            aria-hidden="true"
          >
            <svg viewBox="-100 -100 200 200">
              <circle r="100" className="ring-base" />
            </svg>
            <svg viewBox="-100 -100 200 200" className="ring-trail">
              <circle r="100" pathLength="100" className="trail-glow" />
              <circle r="100" pathLength="100" />
            </svg>
            <svg viewBox="-100 -100 200 200" className="ring-dash">
              <circle r="114" pathLength="100" />
            </svg>
          </div>
          <svg
            className="orbit-lines"
            viewBox={`${-size.w / 2} ${-size.h / 2} ${size.w} ${size.h}`}
            aria-hidden="true"
          >
            {groups.map((group, g) => {
              const shown = isOpen && (!compact || origin === g);
              return group.items.map(({ skill, x, y }, i) => (
                <line
                  key={skill.name}
                  x1={group.open.x}
                  y1={group.open.y}
                  x2={x}
                  y2={y}
                  pathLength="1"
                  className={`branch ${shown ? "shown" : ""} ${
                    focus !== null && focus !== g ? "faded" : ""
                  }`}
                  style={{ "--delay": `${delayOf(g, i)}s` }}
                />
              ));
            })}
          </svg>

          {burst > 0 && isOpen && (
            <div className="shockwave" key={burst} aria-hidden="true">
              <span />
              <span />
            </div>
          )}

          <button
            type="button"
            className="core"
            onClick={toggleCore}
            aria-label={isOpen ? "Close all skills" : "Show all skills"}
          >
            <SharinganEye patternRef={spinRef} />
          </button>
          <div className="core-sparks" aria-hidden="true">
            <span /><span /><span />
          </div>

          {groups.map((group, g) => {
            const shown = isOpen && (!compact || origin === g);
            const GroupIcon = GROUP_ICONS[group.name];
            const lit = focus === g || (focus === null && origin === g);
            return (
              <div
                key={group.name}
                className={`orbit-group ${shown ? "shown" : ""} ${
                  focus !== null && focus !== g ? "faded" : ""
                }`}
              >
                <button
                  type="button"
                  className={`cat ${lit ? "lit" : ""}`}
                  style={pos(isOpen ? group.open : group.idle)}
                  onClick={() => pick(g)}
                  aria-label={group.name}
                  aria-expanded={shown}
                >
                  {lit && (
                    <svg className="bolts" key={burst} viewBox="-60 -60 120 120" aria-hidden="true">
                      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                        <path
                          key={k}
                          d="M0 -50 L6 -60 L-3 -66 L4 -80"
                          transform={`rotate(${k * 51 + 12})`}
                          style={{ "--k": k }}
                        />
                      ))}
                    </svg>
                  )}
                  <GroupIcon aria-hidden="true" />
                  <span className="cat-name" aria-hidden="true">{group.name}</span>
                </button>

                <ul aria-label={`${group.name} skills`}>
                  {group.items.map((item, i) => {
                    const Icon = item.skill.icon;
                    return (
                      <li
                        key={item.skill.name}
                        className="tech"
                        style={{
                          ...pos(shown ? item : isOpen ? group.open : group.idle),
                          "--delay": `${shown ? delayOf(g, i) : 0}s`,
                          "--tint": item.skill.color,
                        }}
                      >
                        <div className="tech-tile" tabIndex={shown ? 0 : -1}>
                          <Icon style={{ color: item.skill.color }} aria-hidden="true" />
                          <span className="tech-name">{item.skill.name}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="orbit-caption" aria-live="polite">
          {current ? (
            <>
              <strong>{current.name}</strong> · {current.items.length} skills
            </>
          ) : (
            `${skills.length} skills in ${groups.length} groups`
          )}
        </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
