"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { moodEmoji, ollie } from "@/content";
import { MOODS, Owl, type Mood } from "./Owl";

const asOwl = (m: string): Mood => ((MOODS as readonly string[]).includes(m) ? (m as Mood) : "happy");

/**
 * The corner companion: Ollie the owl. Mood and line follow the section in view or the
 * page, and each click cycles a reaction. On the home page it appears once the hero
 * (where Ollie already perches) has scrolled away.
 */
export function OllieCompanion() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [visible, setVisible] = useState(!onHome);
  const [mood, setMood] = useState("happy");
  const [line, setLine] = useState<string | null>(null);
  const [fromClick, setFromClick] = useState(false);
  const clicks = useRef(0);
  const hideTimer = useRef<number>(0);

  const say = useCallback((m: string, l: string, click = false) => {
    setMood(m);
    setLine(l);
    setFromClick(click);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setLine(null), 3600);
  }, []);

  // subpages: the page decides who's here and what they say
  useEffect(() => {
    if (onHome) return;
    setVisible(true);
    const o = ollie.pages[pathname];
    if (o) say(o.mood, o.line);
  }, [onHome, pathname, say]);

  // home: show after the hero, and react to the section in view
  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const o = ollie.sections[e.target.id];
          if (o) say(o.mood, o.line);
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
          className="bubble-in absolute bottom-10 right-[calc(100%+8px)] w-max max-w-[220px] rounded-2xl rounded-br-md border border-hairline bg-surface px-3 py-2 t-small text-text shadow-[var(--shadow-panel)]"
        >
          {moodEmoji[mood] && (
            <span className="mr-1.5" aria-hidden="true">
              {moodEmoji[mood]}
            </span>
          )}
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
        <Owl mood={asOwl(mood)} className="h-full w-full" follow={mood === "happy"} />
      </button>
    </div>
  );
}
