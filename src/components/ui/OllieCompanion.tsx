"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ollie } from "@/content";
import { MOODS, Owl, type Mood } from "./Owl";

const asMood = (m: string): Mood => ((MOODS as readonly string[]).includes(m) ? (m as Mood) : "happy");

/**
 * Ollie, floating in the corner. Its mood and line follow the section in view
 * (or the page you're on); each click cycles through twelve reactions.
 * On the home page it appears once the hero (where Ollie already perches) has scrolled away.
 */
export function OllieCompanion() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [visible, setVisible] = useState(!onHome);
  const [mood, setMood] = useState<Mood>("happy");
  const [line, setLine] = useState<string | null>(null);
  const [fromClick, setFromClick] = useState(false);
  const clicks = useRef(0);
  const hideTimer = useRef<number>(0);

  const say = useCallback((m: string, l: string, click = false) => {
    setMood(asMood(m));
    setLine(l);
    setFromClick(click);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setLine(null), 3600);
  }, []);

  // page-level mood on subpages
  useEffect(() => {
    if (onHome) return;
    setVisible(true);
    const p = ollie.pages[pathname];
    if (p) say(p.mood, p.line);
  }, [onHome, pathname, say]);

  // on home: show after the hero, and react to the section in view
  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const s = ollie.sections[e.target.id];
          if (e.isIntersecting && s) say(s.mood, s.line);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    Object.keys(ollie.sections).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [onHome, say]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const react = () => {
    const r = ollie.reactions[clicks.current % ollie.reactions.length];
    clicks.current += 1;
    say(r.mood, r.line, true);
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-30 transition-[opacity,transform] duration-[320ms] md:bottom-6 md:right-6 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {line && (
        <p
          key={line}
          role={fromClick ? "status" : undefined}
          className="bubble-in absolute bottom-10 right-[calc(100%+8px)] w-max max-w-[200px] rounded-2xl rounded-br-md border border-hairline bg-surface px-3 py-2 t-small text-text shadow-[var(--shadow-panel)]"
        >
          {line}
        </p>
      )}
      <button
        type="button"
        onClick={react}
        aria-label={ollie.buttonLabel}
        tabIndex={visible ? 0 : -1}
        className="relative inline-flex h-16 w-16 items-end justify-center rounded-2xl md:h-[72px] md:w-[72px]"
      >
        <Owl mood={mood} className="h-full w-full" follow={mood === "happy"} />
      </button>
    </div>
  );
}
