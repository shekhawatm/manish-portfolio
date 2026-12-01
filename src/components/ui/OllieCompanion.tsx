"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { fred, moodEmoji, ollie } from "@/content";
import { FRED_MOODS, type FredMood } from "@/lib/fred";
import { Fred } from "./Fred";
import { MOODS, Owl, type Mood } from "./Owl";

type Who = "ollie" | "fred";
const CAST = { ollie, fred } as const;

const asOwl = (m: string): Mood => ((MOODS as readonly string[]).includes(m) ? (m as Mood) : "happy");
const asFred = (m: string): FredMood => ((FRED_MOODS as readonly string[]).includes(m) ? (m as FredMood) : "happy");

/**
 * The corner companion. Ollie most of the time; Fred, the Sourcing Hub's mascot,
 * takes over around the tools (the Built section and page). Mood and line follow the
 * section in view or the page; each click cycles the current character's reactions.
 * On the home page it appears once the hero (where Ollie already perches) has scrolled away.
 */
export function OllieCompanion() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [visible, setVisible] = useState(!onHome);
  const [who, setWho] = useState<Who>("ollie");
  const [mood, setMood] = useState("happy");
  const [line, setLine] = useState<string | null>(null);
  const [fromClick, setFromClick] = useState(false);
  const clicks = useRef({ ollie: 0, fred: 0 });
  const hideTimer = useRef<number>(0);

  const say = useCallback((w: Who, m: string, l: string, click = false) => {
    setWho(w);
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
    const f = fred.pages[pathname];
    const o = ollie.pages[pathname];
    if (f) say("fred", f.mood, f.line);
    else if (o) say("ollie", o.mood, o.line);
    else setWho("ollie");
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
          const f = fred.sections[e.target.id];
          const o = ollie.sections[e.target.id];
          if (f) say("fred", f.mood, f.line);
          else if (o) say("ollie", o.mood, o.line);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...Object.keys(ollie.sections), ...Object.keys(fred.sections)].forEach((id) => {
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
    const list = CAST[who].reactions;
    const r = list[clicks.current[who] % list.length];
    clicks.current[who] += 1;
    say(who, r.mood, r.line, true);
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-30 transition-[opacity,transform] duration-[320ms] md:bottom-6 md:right-6 ${
        visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {line && (
        <p
          key={who + line}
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
        aria-label={CAST[who].buttonLabel}
        tabIndex={visible ? 0 : -1}
        className="relative inline-flex h-16 w-16 items-end justify-center rounded-2xl md:h-[72px] md:w-[72px]"
      >
        {who === "fred" ? (
          <Fred mood={asFred(mood)} className="h-full w-[88%]" />
        ) : (
          <Owl mood={asOwl(mood)} className="h-full w-full" follow={mood === "happy"} />
        )}
      </button>
    </div>
  );
}
