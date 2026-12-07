"use client";

import { useEffect, useId, useRef } from "react";

export const MOODS = ["happy", "excited", "wink", "love", "shocked", "sleepy", "thinking", "proud", "dizzy", "curious", "laughing", "cool"] as const;
export type Mood = (typeof MOODS)[number];

const L = { x: 45, y: 58 };
const R = { x: 75, y: 58 };

/** A closed, smiling eye: an upward arc. */
const Arc = ({ x, y, down = false }: { x: number; y: number; down?: boolean }) => (
  <path d={down ? `M${x - 8} ${y - 2} Q${x} ${y + 6} ${x + 8} ${y - 2}` : `M${x - 8} ${y + 2} Q${x} ${y - 7} ${x + 8} ${y + 2}`} fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
);
const Star = ({ x, y, r = 7, fill = "#ffb27a" }: { x: number; y: number; r?: number; fill?: string }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
  }).join(" ");
  return <polygon points={pts} fill={fill} />;
};
const Heart = ({ x, y, s = 1, fill = "#ff6b6b" }: { x: number; y: number; s?: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 4 C-7 -2 -5 -8 0 -4 C5 -8 7 -2 0 4 Z" fill={fill} />
);
const Spiral = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y} m0 -1 a1 1 0 1 1 -1 1 a3 3 0 1 1 3 3 a5 5 0 1 1 -5 -5 a7 7 0 1 1 7 7`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
);

/**
 * Ollie, the site's owl: sleek glossy charcoal with ember eye rings, in twelve moods.
 * Blinks now and then, follows the cursor with its eyes when `follow` is on, and pops
 * a little when its mood changes. Decorative, so hidden from screen readers.
 */
export function Owl({ className = "", follow = true, mood = "happy" }: { className?: string; follow?: boolean; mood?: Mood }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const id = useId().replace(/:/g, "");
  const tracks = follow && (mood === "happy" || mood === "curious" || mood === "shocked");

  useEffect(() => {
    if (!tracks) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = wrap.current;
        const p = pupils.current;
        if (!el || !p) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.45);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 260) * 4.5;
        p.style.transform = `translate(${(dx / d) * k}px, ${(dy / d) * k}px)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [tracks]);

  const tilt = mood === "curious" ? 8 : mood === "thinking" ? -6 : mood === "dizzy" ? -10 : 0;
  const pupilShift = mood === "thinking" ? "translate(-3px,-4px)" : mood === "curious" ? "translate(3px,0)" : undefined;

  const eyes = () => {
    switch (mood) {
      case "excited":
        return (
          <>
            <Star x={L.x} y={L.y} />
            <Star x={R.x} y={R.y} />
          </>
        );
      case "wink":
        return (
          <>
            <circle cx={L.x} cy={L.y} r="5" fill="#fff" />
            <Arc x={R.x} y={R.y} />
          </>
        );
      case "love":
        return (
          <>
            <Heart x={L.x} y={L.y} s={1.3} />
            <Heart x={R.x} y={R.y} s={1.3} />
          </>
        );
      case "shocked":
        return (
          <g ref={pupils} style={{ transition: "transform 180ms ease-out" }}>
            <circle cx={L.x} cy={L.y} r="2.6" fill="#fff" />
            <circle cx={R.x} cy={R.y} r="2.6" fill="#fff" />
          </g>
        );
      case "sleepy":
        return (
          <>
            <path d={`M${L.x - 9} ${L.y} h18`} stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <path d={`M${R.x - 9} ${R.y} h18`} stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case "proud":
      case "laughing":
        return (
          <>
            <Arc x={L.x} y={L.y} />
            <Arc x={R.x} y={R.y} />
          </>
        );
      case "dizzy":
        return (
          <>
            <Spiral x={L.x} y={L.y} />
            <Spiral x={R.x} y={R.y} />
          </>
        );
      case "cool":
        return null;
      default:
        return (
          <g ref={pupils} style={{ transition: "transform 180ms ease-out", transform: pupilShift }}>
            <circle cx={L.x} cy={L.y} r="5" fill="#fff" />
            <circle cx={R.x} cy={R.y} r="5" fill="#fff" />
            <circle cx={L.x + 2} cy={L.y - 2} r="1.5" fill="#0b0b0c" />
            <circle cx={R.x + 2} cy={R.y - 2} r="1.5" fill="#0b0b0c" />
          </g>
        );
    }
  };

  const beak =
    mood === "shocked" ? (
      <ellipse cx="60" cy="74" rx="4" ry="5" fill="#e6b450" />
    ) : mood === "laughing" ? (
      <path d="M53.5 69 L66.5 69 L60 80 Z" fill="#e6b450" stroke="#7a4b0a" strokeWidth="1" />
    ) : (
      <path d="M55.5 70 L60 77 L64.5 70 Z" fill="#e6b450" />
    );

  const extras = () => {
    switch (mood) {
      case "love":
        return <Heart x={92} y={14} s={1.4} />;
      case "sleepy":
        return (
          <text x="86" y="20" fontSize="14" fontWeight="700" fill="#ffb27a" fontFamily="sans-serif">
            z<tspan dx="1" dy="-6" fontSize="10">z</tspan>
          </text>
        );
      case "thinking":
        return (
          <text x="88" y="22" fontSize="18" fontWeight="800" fill="#ffb27a" fontFamily="sans-serif">
            ?
          </text>
        );
      case "proud":
      case "excited":
        return (
          <>
            <Star x={96} y={18} r={5} fill="#e6b450" />
            <Star x={22} y={22} r={3.5} fill="#5fbfb1" />
          </>
        );
      case "laughing":
        return (
          <>
            <path d="M33 66 q-3 6 0 8 q3 -2 0 -8 Z" fill="#5fbfb1" />
            <path d="M87 66 q-3 6 0 8 q3 -2 0 -8 Z" fill="#5fbfb1" />
          </>
        );
      case "shocked":
        return (
          <text x="90" y="22" fontSize="16" fontWeight="800" fill="#ffb27a" fontFamily="sans-serif">
            !
          </text>
        );
      case "cool":
        return (
          <g>
            <rect x="29" y="51" width="28" height="14" rx="6" fill="#0b0b0c" stroke="#fff" strokeOpacity=".35" />
            <rect x="63" y="51" width="28" height="14" rx="6" fill="#0b0b0c" stroke="#fff" strokeOpacity=".35" />
            <path d="M57 56 h6" stroke="#0b0b0c" strokeWidth="3" />
            <path d="M33 54 l6 -2" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        );
      default:
        return null;
    }
  };

  const blush = mood === "happy" || mood === "love" || mood === "laughing" || mood === "wink";

  return (
    <span ref={wrap} className={`owl inline-block ${className}`} aria-hidden="true">
      <svg key={mood} viewBox="0 0 120 120" className="owl-pop h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#34353b" />
            <stop offset="1" stopColor="#141518" />
          </linearGradient>
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".22" />
            <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}e`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffc39a" />
            <stop offset="1" stopColor="#ff8a3d" />
          </linearGradient>
        </defs>
        <ellipse cx="48" cy="112" rx="7" ry="4" fill={`url(#${id}e)`} />
        <ellipse cx="72" cy="112" rx="7" ry="4" fill={`url(#${id}e)`} />
        <g transform={`rotate(${tilt} 60 64)`}>
          {/* wings: raised when excited */}
          <path
            d={mood === "excited" || mood === "laughing" ? "M24 70 q-14 -14 -6 -30 q6 14 12 22 Z M96 70 q14 -14 6 -30 q-6 14 -12 22 Z" : "M24 72 q-8 14 2 26 q4 -12 6 -20 Z M96 72 q8 14 -2 26 q-4 -12 -6 -20 Z"}
            fill="#26272c"
          />
          <path
            d="M28 46 L33 16 L50 33 Q60 30 70 33 L87 16 L92 46 Q100 60 98 80 Q95 109 60 111 Q25 109 22 80 Q20 60 28 46 Z"
            fill={`url(#${id}b)`}
            stroke="rgb(255 255 255 / 0.14)"
            strokeWidth="1.2"
          />
          <path d="M28 46 L33 16 L50 33 Q60 30 70 33 L87 16 L92 46 Q100 60 98 80 Q95 109 60 111 Q25 109 22 80 Q20 60 28 46 Z" fill={`url(#${id}s)`} />
          <ellipse cx="60" cy="90" rx="20" ry="15" fill="rgb(255 255 255 / 0.06)" />
          <path d="M51 86 l4 3 l4 -3 M61 86 l4 3 l4 -3 M56 94 l4 3 l4 -3" fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          {blush && (
            <>
              <ellipse cx="33" cy="72" rx="5" ry="3" fill="#ff8fb1" opacity=".45" />
              <ellipse cx="87" cy="72" rx="5" ry="3" fill="#ff8fb1" opacity=".45" />
            </>
          )}
          <g className={mood === "happy" || mood === "curious" ? "owl-eyes" : undefined}>
            <circle cx={L.x} cy={L.y} r={mood === "shocked" ? 16 : 14} fill="#0b0b0c" stroke={`url(#${id}e)`} strokeWidth="3.5" />
            <circle cx={R.x} cy={R.y} r={mood === "shocked" ? 16 : mood === "curious" ? 15.5 : 14} fill="#0b0b0c" stroke={`url(#${id}e)`} strokeWidth="3.5" />
            {mood === "sleepy" && (
              <>
                <path d={`M${L.x - 14} ${L.y} a14 14 0 0 1 28 0 Z`} fill="#26272c" />
                <path d={`M${R.x - 14} ${R.y} a14 14 0 0 1 28 0 Z`} fill="#26272c" />
              </>
            )}
            {eyes()}
          </g>
          {beak}
          {extras()}
        </g>
      </svg>
    </span>
  );
}
