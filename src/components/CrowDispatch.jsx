import { useEffect, useRef } from "react";
import "../style/CrowDispatch.css";
import { Crow, PerchedCrow } from "./Crow";

// Must match the length of the flight in CrowDispatch.css.
export const FLIGHT_MS = 3000;

// Steady "random" value from 0 to 1, so every render draws the same flock.
const vary = (i, seed) => Math.abs(Math.sin(i * 12.9 + seed) * 43.7) % 1;

const TAKEOFF = Array.from({ length: 8 }, (_, i) => ({
  "--x": `${(vary(i, 1) * 260 - 60).toFixed(0)}px`,
  "--y": `${(-190 - vary(i, 2) * 260).toFixed(0)}px`,
  "--size": (0.55 + vary(i, 3) * 0.6).toFixed(2),
  "--delay": `${(i * 0.17).toFixed(2)}s`,
  "--phase": `${(-vary(i, 14) * 0.72).toFixed(2)}s`,
  left: `${(30 + vary(i, 4) * 60).toFixed(0)}%`,
}));

const EMBERS = Array.from({ length: 16 }, (_, i) => ({
  "--x": `${(vary(i, 5) * 180 - 70).toFixed(0)}px`,
  "--y": `${(-90 - vary(i, 6) * 260).toFixed(0)}px`,
  "--delay": `${(vary(i, 7) * 1.4).toFixed(2)}s`,
  left: `${(vary(i, 8) * 100).toFixed(0)}%`,
}));

// Step 1: crows and embers rise from the Send button while the message is on its way.
export const Takeoff = () => (
  <div className="takeoff" aria-hidden="true">
    {EMBERS.map((style, i) => <i key={i} className="ember" style={style} />)}
    {TAKEOFF.map((style, i) => (
      <svg key={i} className="takeoff-crow" viewBox="-50 -42 100 62" style={style}><Crow /></svg>
    ))}
  </div>
);

const TRAIL = "M-60 390C90 460 190 220 330 250S520 360 620 250S760 120 880 90";

const FLOCK = Array.from({ length: 9 }, (_, i) => ({
  delay: i * 0.11,
  scale: 0.6 + vary(i, 9) * 0.55,
  y: (vary(i, 10) - 0.5) * 110,
  phase: `${(-vary(i, 14) * 0.72).toFixed(2)}s`,
}));

const STARS = Array.from({ length: 34 }, (_, i) => ({
  cx: vary(i, 11) * 800,
  cy: vary(i, 12) * 500,
  r: 0.6 + vary(i, 13) * 1.3,
}));

// Step 2: the flock carries the message past the moon.
const Flight = () => (
  <svg className="flight" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="moon-glow">
        <stop offset="0" stopColor="#ff2a3b" stopOpacity="0.5" />
        <stop offset="1" stopColor="#ff2a3b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="moon-face" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ff9a90" />
        <stop offset="1" stopColor="#e5252a" />
      </linearGradient>
    </defs>
    {STARS.map((star, i) => <circle key={i} className="star" {...star} />)}
    <g className="moon">
      <circle cx="400" cy="230" r="210" fill="url(#moon-glow)" />
      <path transform="translate(400 230) scale(1.45)" fill="url(#moon-face)" d="M20 -58A60 60 0 1 0 58 20A46 46 0 1 1 20 -58Z" />
    </g>
    <path className="trail trail-wide" pathLength="1" d={TRAIL} />
    <path className="trail" pathLength="1" d={TRAIL} />
    {FLOCK.map(({ delay, scale, y, phase }, i) => (
      <g key={i} className="flyer" style={{ offsetPath: `path("${TRAIL}")`, animationDelay: `${delay}s`, "--phase": phase }}>
        <g transform={`translate(0 ${y}) scale(${scale})`}><Crow /></g>
      </g>
    ))}
  </svg>
);

// Step 3: sealed and delivered.
const Sealed = ({ onAgain }) => {
  const title = useRef(null);
  // The form is gone, so move keyboard and screen reader users on to the result.
  useEffect(() => title.current.focus({ preventScroll: true }), []);
  return (
    <div className="sealed-note">
      <PerchedCrow />
      <div className="seal-mark" aria-hidden="true">
        <svg className="seal-embers" viewBox="-100 -100 200 200">
          <circle r="86" pathLength="100" />
          <circle r="96" pathLength="100" />
        </svg>
        <svg viewBox="-50 -50 100 100">
          <circle className="seal-ring" r="45" />
          <circle className="seal-core" r="7" />
          {[0, 120, 240].map((deg) => (
            <path key={deg} transform={`rotate(${deg})`} d="M0 -36A11 11 0 1 1 -8 -16C2 -16 7 -24 0 -36Z" />
          ))}
        </svg>
      </div>
      <h3 ref={title} tabIndex={-1}>Message sent successfully</h3>
      <p>The crow has delivered it. I'll get back to you soon.</p>
      <button type="button" className="again-btn" onClick={onAgain}>Send another</button>
    </div>
  );
};

// Covers the contact panel once the message is delivered.
const CrowDispatch = ({ step, onAgain }) => (
  <div className="dispatch">
    {step === "flying" ? <Flight /> : <Sealed onAgain={onAgain} />}
  </div>
);

export default CrowDispatch;
