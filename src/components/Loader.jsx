import { useEffect, useRef, useState } from "react";
import emblem from "../assets/loader-emblem.webp";
import "../style/Loader.css";

// When each stage begins, in ms.
const TIMELINE = [
  ["gather", 0],
  ["spin", 700],
  ["surge", 1700],
  ["burst", 2400],
  ["opening", 3000],
];
// Reduced motion: hold a still emblem briefly, then open.
const TIMELINE_REDUCED = [
  ["spin", 0],
  ["opening", 700],
];

// Target rotation speed of the tomoe disc, in degrees per second.
const SPEED = { gather: 120, spin: 360, surge: 720, burst: 0, opening: 0 };

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  "--angle": `${i * 22.5 + (i % 3) * 7}deg`,
  "--delay": `${(i % 5) * 0.08}s`,
  "--size": `${3 + (i % 3)}px`,
}));

const RAYS = Array.from({ length: 24 }, (_, i) => ({
  angle: i * 15,
  length: i % 6 === 0 ? 100 : i % 2 === 0 ? 78 : 64,
}));

// Full-screen Sharingan intro: chakra gathers, the tomoe spin up, surge, then burst as the two panels slide apart to reveal the page.
const Loader = ({ onDone }) => {
  const [stage, setStage] = useState("gather");
  const [gone, setGone] = useState(false);
  const discRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeline = reduced ? TIMELINE_REDUCED : TIMELINE;
    const timers = [];
    const start = performance.now();
    let last = start;
    let angle = 0;
    let velocity = 0;
    let current = null;
    let raf;

    document.body.style.overflow = "hidden";

    const tick = (now) => {
      const elapsed = now - start;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;

      const next = timeline.filter(([, at]) => at === 0 || elapsed >= at).pop()[0];
      if (next !== current) {
        current = next;
        setStage(next);
      }

      if (!reduced) {
        // Ease towards the stage's speed so the angle never jumps.
        velocity += (SPEED[current] - velocity) * Math.min(1, dt * 8);
        angle += velocity * dt;
        if (discRef.current) discRef.current.style.transform = `rotate(${angle}deg)`;
        if (ringRef.current) ringRef.current.style.transform = `rotate(${-angle * 0.5}deg)`;
      }

      if (current !== "opening") {
        raf = requestAnimationFrame(tick);
        return;
      }
      timers.push(
        setTimeout(() => onDone && onDone(), 350),
        setTimeout(() => {
          setGone(true);
          document.body.style.overflow = "";
        }, 1400)
      );
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div className={`loader ${stage}`} aria-hidden="true">
      <div className="loader-panel loader-panel-top" />
      <div className="loader-panel loader-panel-bottom" />

      <div className="loader-center">
        <div className="loader-emblem">
          <div className="loader-glow" />

          <svg className="loader-rays" viewBox="-100 -100 200 200">
            <defs>
              <radialGradient id="loaderRay" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">
                <stop offset="0.35" stopColor="#ffd9d4" />
                <stop offset="0.6" stopColor="#ff4a45" />
                <stop offset="1" stopColor="#ff2a2a" stopOpacity="0" />
              </radialGradient>
            </defs>
            {RAYS.map(({ angle, length }) => (
              <polygon
                key={angle}
                points={`-1.3,-30 1.3,-30 0,${-length}`}
                transform={`rotate(${angle})`}
                fill="url(#loaderRay)"
              />
            ))}
          </svg>

          <div className="loader-layer" ref={ringRef}>
            <img src={emblem} alt="" className="loader-ring" />
          </div>

          <div className="loader-gather" />

          <div className="loader-layer" ref={discRef}>
            <svg className="loader-swirl" viewBox="-100 -100 200 200">
              {[0, 72, 144, 216, 288].map((a) => (
                <path key={a} d="M10 -8 C32 -22 36 -44 14 -57 C28 -40 24 -24 10 -8Z" transform={`rotate(${a})`} />
              ))}
            </svg>
            <img src={emblem} alt="" className="loader-disc loader-ghost loader-ghost-far" />
            <img src={emblem} alt="" className="loader-disc loader-ghost" />
            <img src={emblem} alt="" className="loader-disc" />
            <div className="loader-streaks" />
          </div>

          <img src={emblem} alt="" className="loader-core" />

          <div className="loader-particles">
            {PARTICLES.map((style) => (
              <span key={style["--angle"]} style={style} />
            ))}
          </div>

          <div className="loader-flash" />
          {/* traced over the "b" in the emblem image, which is 640 units wide */}
          <svg className="loader-letter" viewBox="0 0 640 640">
            <path
              fillRule="evenodd"
              d="M278 274 L301 261 V296 A40 40 0 1 1 301 361 L283 370 V281 Z M322 313 A16 16 0 1 0 322 345 A16 16 0 1 0 322 313 Z"
            />
          </svg>
          <div className="loader-shockwave" />
          <div className="loader-shockwave loader-shockwave-late" />
        </div>
      </div>
    </div>
  );
};

export default Loader;
