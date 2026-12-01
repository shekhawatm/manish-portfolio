import { PlayArtClient } from "./PlayArtClient";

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

/** 2. A world of connected dots: one hub, linked across continents.
 *  Hover or click: the meridian turns, the arcs glow and every city pulses. */
export function WorldArt({ label, className = "" }: P) {
  const nodes: [number, number, string][] = [
    [140, 112, T], [156, 200, E], [204, 84, G], [212, 236, T], [326, 98, T], [356, 176, G], [312, 232, E],
  ];
  const hub: [number, number] = [276, 152];
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      <circle cx="240" cy="160" r="140" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" />
      <g className="a-spin">
        <ellipse cx="240" cy="160" rx="70" ry="140" {...L} />
      </g>
      <path d="M100 160 h280 M119 90 h242 M119 230 h242" {...L} />
      <g className="a-glow">
        {nodes.map(([x, y], i) => {
          const mx = (hub[0] + x) / 2;
          const my = (hub[1] + y) / 2 - Math.hypot(x - hub[0], y - hub[1]) * 0.3;
          return <path key={`a${i}`} d={`M${hub[0]} ${hub[1]} Q ${mx} ${my} ${x} ${y}`} {...L} stroke={T} strokeOpacity="0.7" />;
        })}
      </g>
      {nodes.map(([x, y, c], i) => (
        <circle key={`n${i}`} className="a-pulse" style={{ "--d": `${i * 90}ms` } as React.CSSProperties} cx={x} cy={y} r="7" fill={c} />
      ))}
      <circle className="a-ping" cx={hub[0]} cy={hub[1]} r="18" {...L} stroke={E} />
      <circle cx={hub[0]} cy={hub[1]} r="11" fill={E} />
    </svg>
  );
}

/** 3. A team tree growing from one seed. Hover or click: the leaves pop in, one team at a time. */
export function TreeArt({ label, className = "" }: P) {
  const leaves: [number, number, string][] = [
    [120, 70, T], [180, 44, E], [240, 30, G], [300, 44, T], [360, 70, E], [150, 120, G], [330, 120, T], [210, 96, T], [270, 96, E],
  ];
  return (
    <svg viewBox="0 0 480 320" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      <path d="M240 280 V160" {...L} strokeWidth="2" />
      {leaves.map(([x, y], i) => (
        <path key={`b${i}`} d={`M240 ${i < 5 ? 160 : 200} Q ${(240 + x) / 2} ${y + 60} ${x} ${y}`} {...L} />
      ))}
      {leaves.map(([x, y, c], i) => (
        <circle key={`l${i}`} className="a-pop" style={{ "--d": `${i * 70}ms` } as React.CSSProperties} cx={x} cy={y} r="14" fill={c} />
      ))}
      <ellipse cx="240" cy="290" rx="64" ry="10" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" />
      <circle cx="240" cy="280" r="10" fill={G} />
    </svg>
  );
}

/** 4. Lift-off: a small rocket. Hover or click: it rises with a flickering flame, then settles. */
export function RocketArt({ label, className = "" }: P) {
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      {[[70, 80], [250, 60], [262, 170], [58, 200]].map(([x, y], i) => (
        <path key={i} className="a-twinkle" style={{ "--d": `${i * 160}ms` } as React.CSSProperties} d={`M${x} ${y - 7} V ${y + 7} M ${x - 7} ${y} H ${x + 7}`} {...L} stroke={G} />
      ))}
      <path d="M96 268 h128" {...L} />
      <g className="a-rocket">
        <g className="a-flame">
          <path d="M140 210 Q 160 276 180 210 Z" fill={G} />
          <path d="M150 214 Q 160 250 170 214 Z" fill={E} />
        </g>
        <path d="M160 40 C 200 80, 206 150, 192 206 H 128 C 114 150, 120 80, 160 40 Z" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" />
        <circle cx="160" cy="120" r="18" fill={T} />
        <circle cx="160" cy="120" r="8" fill={F} opacity=".5" />
        <path d="M128 180 L 100 220 L 130 212 Z" fill={E} />
        <path d="M192 180 L 220 220 L 190 212 Z" fill={E} />
      </g>
    </svg>
  );
}

/** 5. A cosy desk: laptop with a tiny hiring board, a lamp, a plant and a steaming mug.
 *  Hover or click: the board fills in, the steam rises and the plant sways. */
export function DeskArt({ label, className = "" }: P) {
  const cols = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label} className={`draw h-auto w-full ${className}`}>
      {/* lamp */}
      <path d="M58 196 v-70 l26 -34" {...L} strokeWidth="2.5" />
      <path d="M70 84 l30 -10 l10 26 l-30 10 Z" fill={G} />
      <path className="a-beam" d="M98 98 L140 196 L176 196 Z" fill={G} opacity=".08" />
      <rect x="44" y="194" width="30" height="6" rx="3" fill="var(--ill-line)" />
      {/* desk */}
      <rect x="20" y="200" width="360" height="8" rx="4" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" />
      {/* laptop */}
      <rect x="118" y="78" width="168" height="112" rx="12" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" />
      <rect x="130" y="90" width="144" height="88" rx="7" fill="var(--sunk)" />
      {cols.map((c) => (
        <g key={c}>
          <rect x={138 + c * 34} y="98" width="28" height="5" rx="2.5" fill="var(--ill-line)" />
          {Array.from({ length: 3 - (c > 1 ? c - 1 : 0) }).map((_, r) => (
            <rect
              key={r}
              className="a-card"
              style={{ "--d": `${(c * 3 + r) * 60}ms` } as React.CSSProperties}
              x={138 + c * 34}
              y={110 + r * 20}
              width="28"
              height="14"
              rx="4"
              fill={c === 3 ? G : r === 0 ? E : T}
              opacity={c === 3 ? 1 : 0.85}
            />
          ))}
        </g>
      ))}
      <path d="M100 200 L 118 190 H 286 L 304 200 Z" fill={F} stroke="var(--ill-line)" strokeWidth="1.5" />
      {/* mug + steam */}
      <rect x="316" y="160" width="30" height="38" rx="7" fill={E} />
      <path d="M346 170 q 13 0 13 11 t -13 11" {...L} stroke={E} strokeWidth="3" />
      <g className="a-steam">
        <path d="M324 150 q 5 -7 0 -14 q -5 -7 0 -14" {...L} />
        <path d="M336 150 q 5 -7 0 -14 q -5 -7 0 -14" {...L} />
      </g>
      {/* plant */}
      <g className="a-sway">
        <path d="M368 166 q -18 -22 -6 -44 q 8 22 6 44 Z" fill={T} />
        <path d="M368 166 q 4 -26 22 -34 q -4 22 -22 34 Z" fill={T} opacity=".75" />
      </g>
      <rect x="354" y="166" width="28" height="32" rx="6" fill={G} />
    </svg>
  );
}

/**
 * Wrap an illustration so it plays its little animation on hover (pointer devices)
 * or on click/tap/Enter (everyone). Nothing plays with reduced motion.
 */
export function PlayArt({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return <PlayArtClient label={label} className={className}>{children}</PlayArtClient>;
}
