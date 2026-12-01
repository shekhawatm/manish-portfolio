"use client";

import { useEffect, useId, useRef } from "react";

/**
 * Ollie, the site's owl: a sleek, glossy charcoal owl with ember eye rings.
 * Blinks now and then and follows the cursor with its eyes (pointer devices only).
 * Still for anyone who prefers reduced motion. Decorative, so hidden from screen readers.
 */
export function Owl({ className = "", follow = true }: { className?: string; follow?: boolean }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const pupils = useRef<SVGGElement>(null);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    if (!follow) return;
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
  }, [follow]);

  return (
    <span ref={wrap} className={`owl inline-block ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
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
            <stop offset="0" stopColor="#ffa462" />
            <stop offset="1" stopColor="#e2600f" />
          </linearGradient>
        </defs>
        {/* feet */}
        <ellipse cx="48" cy="112" rx="7" ry="4" fill={`url(#${id}e)`} />
        <ellipse cx="72" cy="112" rx="7" ry="4" fill={`url(#${id}e)`} />
        {/* body with ear tufts */}
        <path
          d="M28 46 L33 16 L50 33 Q60 30 70 33 L87 16 L92 46 Q100 60 98 80 Q95 109 60 111 Q25 109 22 80 Q20 60 28 46 Z"
          fill={`url(#${id}b)`}
          stroke="rgb(255 255 255 / 0.14)"
          strokeWidth="1.2"
        />
        <path d="M28 46 L33 16 L50 33 Q60 30 70 33 L87 16 L92 46 Q100 60 98 80 Q95 109 60 111 Q25 109 22 80 Q20 60 28 46 Z" fill={`url(#${id}s)`} />
        {/* belly */}
        <ellipse cx="60" cy="90" rx="20" ry="15" fill="rgb(255 255 255 / 0.06)" />
        <path d="M51 86 l4 3 l4 -3 M61 86 l4 3 l4 -3 M56 94 l4 3 l4 -3" fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* eyes */}
        <g className="owl-eyes">
          <circle cx="45" cy="58" r="14" fill="#0b0b0c" stroke={`url(#${id}e)`} strokeWidth="3.5" />
          <circle cx="75" cy="58" r="14" fill="#0b0b0c" stroke={`url(#${id}e)`} strokeWidth="3.5" />
          <g ref={pupils} style={{ transition: "transform 180ms ease-out" }}>
            <circle cx="45" cy="58" r="5" fill="#fff" />
            <circle cx="75" cy="58" r="5" fill="#fff" />
            <circle cx="47" cy="56" r="1.5" fill="#0b0b0c" />
            <circle cx="77" cy="56" r="1.5" fill="#0b0b0c" />
          </g>
        </g>
        {/* beak */}
        <path d="M55.5 70 L60 77 L64.5 70 Z" fill="#e6b450" />
      </svg>
    </span>
  );
}
