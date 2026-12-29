// Flying crow facing right, drawn around 0,0 (about 94 wide). The wings flap in CSS.
export const Crow = ({ className = "" }) => (
  <g className={`crow ${className}`}>
    <path className="wing" d="M18 -6C20 -18 28 -30 38 -37L35 -29L42 -31L36 -23L42 -22L34 -15L37 -12C30 -7 24 -4 18 -4Z" />
    <path d="M47 -3L36 -8C31 -13 23 -12 19 -7C8 -6 -8 -3 -20 3L-46 7L-39 11L-47 15L-34 16C-20 17 2 14 16 8C25 4 31 2 36 -1Z" />
    <path className="wing" d="M14 -5C10 -18 0 -30 -14 -38L-12 -31L-22 -35L-18 -27L-29 -29L-23 -20L-33 -19L-24 -12L-30 -8C-20 -4 -6 -1 4 0Z" />
  </g>
);

// Crow resting on a bare tree, for the corner of the "sent" screen.
export const PerchedCrow = ({ className = "" }) => (
  <svg className={`perched ${className}`} viewBox="0 0 270 300" aria-hidden="true">
    <g className="perched-tree">
      <path strokeWidth="13" d="M262 -5C244 70 240 160 258 305" />
      <path strokeWidth="8" d="M256 256C216 236 170 226 122 225" />
      <path strokeWidth="4.5" d="M124 225C82 223 44 232 6 248M250 110C232 92 214 82 190 76" />
      <path strokeWidth="3" d="M84 226C66 214 52 210 34 210M60 232C48 244 40 252 34 264M206 84C202 66 194 52 184 40M248 60C236 44 226 34 212 24" />
    </g>
    <path className="perched-legs" d="M136 196L133 224M151 201L150 226" />
    <path
      className="perched-body"
      d="M56 97L84 85C90 68 112 63 125 78C136 91 151 108 161 132C171 158 187 184 207 215L193 210L200 231L180 215C172 215 160 207 148 201C126 199 104 183 98 155C94 137 97 121 94 109C84 107 71 103 56 97Z"
    />
    <circle className="perched-eye" cx="103" cy="84" r="2.6" />
  </svg>
);
