/**
 * Five original illustrations in one style: flat shapes in ember, teal and gold on the
 * canvas, rounded corners, thin outlines, no gradients inside shapes. Outlines carry
 * pathLength="1" so they draw in once when the wrapper gets `.in` (see globals.css).
 * Colours come from --ill-* tokens, so each one themes with light and dark.
 */

const L = { stroke: "var(--ill-line)", strokeWidth: 1.5, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const E = "var(--ill-ember)";
const T = "var(--ill-teal)";
const G = "var(--ill-gold)";
const F = "var(--ill-fill)";

type P = { label: string; className?: string };

/** 1. Hiring pipeline: candidates narrowing through five stages to one joiner.
 *  A wide row on larger screens, a vertical stack on phones so the labels stay readable. */
export function PipelineArt({ label, className = "", stages }: P & { stages: string[] }) {
  const dots = [6, 4, 3, 2, 1];
  const fillFor = (i: number, j: number) => (i === dots.length - 1 ? G : j === 0 ? E : T);
  const mono = { fontSize: 12, fontFamily: "var(--font-geist-mono), monospace", fill: "var(--muted)", letterSpacing: "0.08em" };
  return (
    <div role="img" aria-label={label} className={className}>
      {/* wide */}
      <svg viewBox="0 0 960 136" className="draw hidden h-auto w-full sm:block" aria-hidden="true">
        {dots.map((n, i) => {
          const x = 8 + i * 192;
          return (
            <g key={i}>
              <rect x={x} y="8" width="160" height="120" rx="16" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
              <text x={x + 20} y="40" {...mono}>
                {stages[i]?.toUpperCase()}
              </text>
              {Array.from({ length: n }).map((_, j) => (
                <circle key={j} cx={x + 32 + (j % 3) * 30} cy={76 + Math.floor(j / 3) * 28} r="9" fill={fillFor(i, j)} />
              ))}
              {i < dots.length - 1 && <path d={`M${x + 168} 68 h16`} {...L} pathLength="1" />}
            </g>
          );
        })}
      </svg>
      {/* phone */}
      <svg viewBox="0 0 320 352" className="draw mx-auto block h-auto w-full max-w-[360px] sm:hidden" aria-hidden="true">
        {dots.map((n, i) => {
          const y = 4 + i * 70;
          return (
            <g key={i}>
              <rect x="4" y={y} width="312" height="56" rx="14" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
              <text x="20" y={y + 33} {...mono}>
                {stages[i]?.toUpperCase()}
              </text>
              {Array.from({ length: n }).map((_, j) => (
                <circle key={j} cx={292 - j * 26} cy={y + 28} r="8" fill={fillFor(i, j)} />
              ))}
              {i < dots.length - 1 && <path d={`M160 ${y + 58} v10`} {...L} pathLength="1" />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** 2. A world of connected dots: one hub, linked across continents. */
export function WorldArt({ label, className = "" }: P) {
  // dots spread across the globe; the hub (India) links to each with a soft arc
  const nodes: [number, number, string][] = [
    [140, 112, T], [156, 200, E], [204, 84, G], [212, 236, T], [326, 98, T], [356, 176, G], [312, 232, E],
  ];
  const hub: [number, number] = [276, 152];
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      <circle cx="240" cy="160" r="140" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
      <ellipse cx="240" cy="160" rx="70" ry="140" {...L} pathLength="1" />
      <path d="M100 160 h280 M119 90 h242 M119 230 h242" {...L} pathLength="1" />
      {nodes.map(([x, y], i) => {
        const mx = (hub[0] + x) / 2;
        const my = (hub[1] + y) / 2 - Math.hypot(x - hub[0], y - hub[1]) * 0.3;
        return <path key={`a${i}`} d={`M${hub[0]} ${hub[1]} Q ${mx} ${my} ${x} ${y}`} {...L} stroke={T} strokeOpacity="0.7" pathLength="1" />;
      })}
      {nodes.map(([x, y, c], i) => (
        <circle key={`n${i}`} cx={x} cy={y} r="7" fill={c} />
      ))}
      <circle cx={hub[0]} cy={hub[1]} r="11" fill={E} />
      <circle cx={hub[0]} cy={hub[1]} r="18" {...L} stroke={E} pathLength="1" />
    </svg>
  );
}

/** 3. A team tree growing from one seed. */
export function TreeArt({ label, className = "" }: P) {
  const leaves: [number, number, string][] = [
    [120, 70, T], [180, 44, E], [240, 30, G], [300, 44, T], [360, 70, E], [150, 120, G], [330, 120, T], [210, 96, T], [270, 96, E],
  ];
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      <path d="M240 280 V160" {...L} strokeWidth="2" pathLength="1" />
      {leaves.map(([x, y], i) => (
        <path key={`b${i}`} d={`M240 ${i < 5 ? 160 : 200} Q ${(240 + x) / 2} ${y + 60} ${x} ${y}`} {...L} pathLength="1" />
      ))}
      {leaves.map(([x, y, c], i) => (
        <circle key={`l${i}`} cx={x} cy={y} r="14" fill={c} />
      ))}
      <ellipse cx="240" cy="290" rx="64" ry="10" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
      <circle cx="240" cy="280" r="10" fill={G} />
    </svg>
  );
}

/** 4. Lift-off: a small rocket for launches. */
export function RocketArt({ label, className = "" }: P) {
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      <path d="M160 40 C 200 80, 206 150, 192 206 H 128 C 114 150, 120 80, 160 40 Z" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
      <circle cx="160" cy="120" r="18" fill={T} />
      <path d="M128 180 L 100 220 L 130 212 Z" fill={E} />
      <path d="M192 180 L 220 220 L 190 212 Z" fill={E} />
      <path d="M140 210 Q 160 270 180 210 Z" fill={G} />
      <path d="M150 214 Q 160 246 170 214 Z" fill={E} />
      {[[70, 80], [250, 60], [262, 170], [58, 200]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 7} V ${y + 7} M ${x - 7} ${y} H ${x + 7}`} {...L} stroke={G} pathLength="1" />
      ))}
      <path d="M96 268 h128" {...L} pathLength="1" />
    </svg>
  );
}

/** 5. A small desk with a laptop and a mug. */
export function DeskArt({ label, className = "" }: P) {
  return (
    <svg viewBox="0 0 360 220" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      <path d="M24 176 H 336" {...L} strokeWidth="2" pathLength="1" />
      <path d="M56 176 V 212 M 304 176 V 212" {...L} pathLength="1" />
      {/* laptop */}
      <rect x="104" y="72" width="152" height="96" rx="10" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
      <rect x="118" y="86" width="124" height="68" rx="6" fill="var(--sunk)" />
      <rect x="130" y="98" width="56" height="8" rx="4" fill={E} />
      <rect x="130" y="114" width="88" height="6" rx="3" fill={T} opacity="0.8" />
      <rect x="130" y="128" width="64" height="6" rx="3" fill={T} opacity="0.5" />
      <path d="M88 176 L 104 168 H 256 L 272 176 Z" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" pathLength="1" />
      {/* mug */}
      <rect x="284" y="136" width="28" height="36" rx="6" fill={G} />
      <path d="M312 146 q 12 0 12 10 t -12 10" {...L} stroke={G} pathLength="1" />
      <path d="M292 124 q 4 -6 0 -12 M302 124 q 4 -6 0 -12" {...L} pathLength="1" />
      {/* plant */}
      <rect x="52" y="146" width="28" height="28" rx="6" fill={E} />
      <path d="M66 146 q -16 -18 -4 -34 q 4 18 4 34 q 2 -20 16 -28 q -2 18 -16 28" fill={T} />
    </svg>
  );
}
