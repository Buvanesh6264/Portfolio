import { memo } from "react";

// Drawn stand-ins for screenshots. The words in them are the project's real modules and
// steps; the charts are plain decoration, so they carry no numbers.
const ART = [
  // ring and bars
  <g key="ring">
    <circle cx="40" cy="30" r="20" className="art-dim" strokeWidth="7" />
    <circle cx="40" cy="30" r="20" className="art-line" strokeWidth="7" strokeDasharray="80 126" />
    <circle cx="105" cy="30" r="22" className="art-line" strokeWidth="2.5" />
    <circle cx="105" cy="30" r="14" className="art-dim" strokeWidth="1.5" strokeDasharray="3 3" />
    <path className="art-dim" strokeWidth="1.5" d="M62 30H82M128 30H150" />
    {[18, 30, 24, 40, 28, 46, 36].map((h, i) => (
      <rect key={i} className="art-fill" x={158 + i * 11} y={54 - h} width="6" height={h} rx="1" />
    ))}
  </g>,
  // table
  <g key="table">
    {[0, 1, 2, 3, 4].map((row) => (
      <g key={row}>
        <rect className="art-bar" x="8" y={6 + row * 11} width={34 + ((row * 13) % 20)} height="4" rx="2" />
        <rect className="art-bar" x="78" y={6 + row * 11} width={62 - ((row * 17) % 26)} height="4" rx="2" />
        <rect className={row % 2 ? "art-bar" : "art-fill"} x="166" y={5 + row * 11} width="24" height="6" rx="3" />
        <rect className="art-bar" x="208" y={6 + row * 11} width="22" height="4" rx="2" />
      </g>
    ))}
  </g>,
  // line chart
  <g key="chart">
    <path className="art-dim" strokeWidth="0.7" d="M8 12H232M8 26H232M8 40H232M8 54H232" />
    <path className="art-area" d="M8 46C30 44 38 20 60 22S92 46 114 40S146 8 170 14S206 38 232 18V56H8Z" />
    <path className="art-line" strokeWidth="2" d="M8 46C30 44 38 20 60 22S92 46 114 40S146 8 170 14S206 38 232 18" />
    <path className="art-dim" strokeWidth="1.5" d="M8 50C34 48 46 34 70 36S110 50 132 46S170 26 192 30S216 44 232 34" />
  </g>,
];

const Art = ({ variant }) => (
  <svg className="screen-art" viewBox="0 0 240 60" aria-hidden="true">{ART[variant % ART.length]}</svg>
);

const Bar = () => (
  <span className="screen-bar" aria-hidden="true"><i /><i /><i /></span>
);

// Large screen in the filmstrip: the first screenshot, or else a drawing with modules in the sidebar, the project's steps in the middle.
export const ProjectScreen = memo(({ project, number }) => {
  const shot = project.images?.[0];
  if (shot) {
    return (
      <span className="screen">
        <img className="screen-shot" src={shot.src} alt={project.title} width="1280" height="800" loading="lazy" decoding="async" />
      </span>
    );
  }
  const tiles = project.flow ?? project.modules;
  return (
    <span className="screen">
      <Bar />
      <span className="screen-body">
        <span className="screen-side" aria-hidden="true">
          {project.modules.slice(0, 9).map((m) => <span key={m.title}>{m.title}</span>)}
        </span>
        <span className="screen-main">
          <span className="screen-title"><b>{number}</b> {project.title}</span>
          <span className="screen-tiles" aria-hidden="true">
            {tiles.map((t, i) => (
              <span key={t.title}><b>{i + 1}</b>{t.title}</span>
            ))}
          </span>
          <Art variant={Number(number) - 1} />
        </span>
      </span>
    </span>
  );
});

// Small screen above a module's description.
export const ModuleScreen = ({ title, variant }) => (
  <span className="screen screen-small" aria-hidden="true">
    <Bar />
    <span className="screen-main">
      <span className="screen-title">{title}</span>
      <Art variant={variant} />
    </span>
  </span>
);
