// The eye at the centre of the skill orbit, drawn on a circle of radius 100.
// Three stacked layers, so the browser can turn the pattern (patternRef lets the parent
// speed it up) and the small inner eye without redrawing anything.
const VIEW = "-104 -104 208 208";
const INK = "#0b0203";
const THIRDS = [0, 120, 240];

const point = (deg, r) => {
  const a = (deg * Math.PI) / 180;
  return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
};

// A band that starts thick at one small circle and thins out towards the next one.
const BAND = (() => {
  const outer = [];
  const inner = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const thin = Math.max(0, (t - 0.5) / 0.5) ** 1.4;
    const deg = -90 + t * 120;
    outer.push(point(deg, 68 - 9 * thin));
    inner.unshift(point(deg, 48 + 8 * thin));
  }
  return `M${outer.join("L")}L${inner.join("L")}Z`;
})();

// The knot: three long arcs that meet in points and pass over and under each other.
const TIPS = [-90, 30, 150].map((deg) => point(deg, 92));
const KNOT = `M${TIPS[0]}A80.1 80.1 0 0 0 ${TIPS[1]}A80.1 80.1 0 0 0 ${TIPS[2]}A80.1 80.1 0 0 0 ${TIPS[0]}Z`;

// A piece of the first arc, between two angles on that arc's own circle.
const knotPiece = (from, to) => {
  const at = (deg) => {
    const a = (deg * Math.PI) / 180;
    return `${(46.85 + Math.cos(a) * 80.1).toFixed(2)} ${(-27.05 + Math.sin(a) * 80.1).toFixed(2)}`;
  };
  return `M${at(from)}A80.1 80.1 0 0 0 ${at(to)}`;
};
const KNOT_OVER_BAND = knotPiece(222, 172); // where an arc lies on top of the band
const CROSSING = 174.3; // where it lies on top of the next arc

const TOMOE = "M0 -7.6A7.6 7.6 0 1 0 4 6.46C10.5 2.5 14.5 -3 15.5 -10.500C12 -7.8 6 -8.4 0 -7.600Z";
const BLADE = "M-10 -5C-12.5 -15 -8 -25 5 -30C0.5 -22 3.5 -13 11.5 -5Z";

const turned = (path, props) =>
  THIRDS.map((deg) => <path key={deg} d={path} transform={`rotate(${deg})`} {...props} />);

const SharinganEye = ({ patternRef }) => (
  <span className="eye" aria-hidden="true">
    <svg viewBox={VIEW}>
      <defs>
        <radialGradient id="eyeIris" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100">
          <stop offset="0" stopColor="#f3161f" />
          <stop offset="0.46" stopColor="#d1121b" />
          <stop offset="0.8" stopColor="#98101a" />
          <stop offset="1" stopColor="#4d070d" />
        </radialGradient>
      </defs>
      <circle r="100" fill="url(#eyeIris)" />
      <circle r="83" fill="none" stroke="#ff3038" strokeWidth="1.4" opacity="0.8" />
    </svg>

    <svg viewBox={VIEW} ref={patternRef} className="eye-pattern">
      <defs>
        <mask id="eyeGaps" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200">
          <rect x="-100" y="-100" width="200" height="200" fill="#fff" />
          {turned(KNOT_OVER_BAND, { fill: "none", stroke: "#000", strokeWidth: 7.6 })}
          {THIRDS.map((deg) => (
            <circle key={deg} r="8.5" cy="-57" transform={`rotate(${deg})`} fill="#000" />
          ))}
        </mask>
        <mask id="eyeWeave" maskUnits="userSpaceOnUse" x="-100" y="-100" width="200" height="200">
          <rect x="-100" y="-100" width="200" height="200" fill="#fff" />
          {turned(knotPiece(CROSSING + 5.5, CROSSING - 5.5), { fill: "none", stroke: "#000", strokeWidth: 7.6 })}
        </mask>
        <clipPath id="eyeEdge">
          <circle r="99" />
        </clipPath>
      </defs>
      <g fill={INK} mask="url(#eyeGaps)">
        {turned(BAND)}
        <g clipPath="url(#eyeEdge)">
          {THIRDS.map((deg) => (
            <rect key={deg} x="-19.5" y="58" width="39" height="50" transform={`rotate(${deg})`} />
          ))}
        </g>
      </g>
      <path d={KNOT} fill="none" stroke={INK} strokeWidth="3.8" strokeMiterlimit="8" mask="url(#eyeWeave)" />
      {turned(knotPiece(CROSSING + 7, CROSSING - 7), { fill: "none", stroke: INK, strokeWidth: 3.8 })}
      {THIRDS.map((deg) => (
        <circle
          key={deg}
          r="10"
          cy="-57"
          transform={`rotate(${deg})`}
          fill="#d1121b"
          stroke={INK}
          strokeWidth="3.6"
        />
      ))}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <path key={deg} d={TOMOE} fill={INK} transform={`rotate(${deg}) translate(82 0)`} />
      ))}
    </svg>

    <svg viewBox={VIEW} className="eye-core">
      <g transform="scale(0.8)">
      {turned(`M${point(-70, 21)}A21 21 0 0 1 ${point(-8, 21)}`, {
        fill: "none",
        stroke: INK,
        strokeWidth: 3.4,
        strokeLinecap: "round",
      })}
      <circle r="12" fill={INK} />
      {turned(BLADE, { fill: INK })}
      <circle r="7" fill="#ff2a32" />
      </g>
    </svg>

    <svg viewBox={VIEW}>
      <circle r="100" fill="none" stroke="#2a0306" strokeWidth="5" />
      <circle r="102.5" fill="none" stroke="#ff3a40" strokeWidth="2" />
    </svg>
  </span>
);

export default SharinganEye;
