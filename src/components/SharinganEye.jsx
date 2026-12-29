// The three-bladed eye at the centre of the skill orbit. The blades spin (bladesRef
// lets the parent speed them up); the "b" stays upright and turns into a dot when open.
// Three stacked SVGs, so the browser can spin the blades without redrawing the rest.
const VIEW = "-104 -104 208 208";

const SharinganEye = ({ bladesRef }) => (
  <span className="eye" aria-hidden="true">
    <svg viewBox={VIEW}>
      <defs>
        <radialGradient id="eyeRed" r="100" cx="0" cy="0" gradientUnits="userSpaceOnUse">
          <stop offset="0.4" stopColor="#f03a3e" />
          <stop offset="0.66" stopColor="#d92d32" />
          <stop offset="0.67" stopColor="#a8242a" />
          <stop offset="1" stopColor="#c62d33" />
        </radialGradient>
      </defs>
      <circle r="100" fill="url(#eyeRed)" stroke="#ff5257" strokeWidth="5" />
      <circle r="67" fill="none" stroke="#7a1a20" strokeWidth="4" />
    </svg>
    <svg viewBox={VIEW} ref={bladesRef} className="eye-blades" fill="#1f080c">
      <circle r="46" />
      {[0, 120, 240].map((deg) => (
        <path
          key={deg}
          d="M17 -86 C-8 -78 -20 -60 -25 -37 L16 -41 C5 -56 6 -72 17 -86 Z"
          transform={`rotate(${deg})`}
        />
      ))}
    </svg>
    <svg viewBox={VIEW} fill="#ff4a4e">
      <path
        className="eye-b"
        fillRule="evenodd"
        d="M-17 -27 H-7 V-13.5 A18 18 0 1 1 -17 3 Z M1 -4.5 A7.5 7.5 0 1 0 1 10.5 A7.5 7.5 0 1 0 1 -4.5 Z"
      />
      <circle className="eye-dot" r="13" />
    </svg>
  </span>
);

export default SharinganEye;
