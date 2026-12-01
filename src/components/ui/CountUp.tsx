"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Counts up once, the first time it scrolls into view. The server renders the final
 * number (for search, no-JS and screen readers), and its width is reserved, so the
 * count never shifts the layout.
 */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);
  const armed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top > window.innerHeight) {
      armed.current = true;
      setValue(0);
    }
  }, [reduce]);

  useEffect(() => {
    if (!inView || !armed.current) return;
    armed.current = false;
    const c = animate(0, to, { duration: 1.2, ease: [0.22, 1, 0.36, 1], onUpdate: setValue });
    return () => c.stop();
  }, [inView, to]);

  const final = `${to}${suffix}`;
  return (
    <span ref={ref} className="relative inline-block tnum">
      <span className="invisible" aria-hidden="true">
        {final}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {Math.round(value)}
        {suffix}
      </span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
