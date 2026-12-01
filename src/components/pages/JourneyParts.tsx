"use client";

import { Briefcase, CalendarDays, Settings2, Trophy, UserPlus, Wrench } from "lucide-react";
import { useRef, useState } from "react";
import { journey, journeyPage as jp, work, type JourneyKind } from "@/content";
import { CompanyLogo } from "../ui/CompanyLogo";

const kindIcon: Record<JourneyKind, typeof Briefcase> = { role: Briefcase, win: Trophy, hire: UserPlus, tool: Wrench, ops: Settings2, event: CalendarDays };

/** Company tabs: Fireflies.ai first and open; arrow keys move between tabs. */
export function CompanyTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const roles = (org: string) => journey.roles.filter((r) => r.org.includes(org) || r.title.includes(org));
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + work.length) % work.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  const w = work[active];
  return (
    <div className="reveal">
      <div role="tablist" aria-label={jp.companiesTitle} className="-mx-1 flex flex-wrap gap-1">
        {work.map((c, i) => (
          <button
            key={c.org + c.years}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === active}
            aria-controls={`panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`inline-flex h-11 items-center gap-2 rounded-lg px-3 t-small transition-colors duration-200 ${
              i === active ? "bg-surface text-text ring-1 ring-hairline-strong" : "text-muted hover:text-text"
            }`}
          >
            <CompanyLogo name={c.org} tint={c.color} className="h-6 w-6 text-[11px]" />
            {c.org}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="card mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="t-card flex items-center gap-3">
            <CompanyLogo name={w.org} tint={w.color} className="h-10 w-10 text-[16px]" />
            {w.org}
          </p>
          <p className="t-label tnum">{w.years}</p>
        </div>
        <ol className="mt-4 space-y-3 border-l border-hairline pl-4">
          {roles(w.org).map((r) => (
            <li key={r.title + r.years}>
              <p className="t-label tnum">{r.years}</p>
              <p className="mt-1 text-text">{r.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Changelog grouped by year, with a sticky year filter and a small icon for each kind of entry. */
export function Changelog() {
  const years = Array.from(new Set(jp.entries.map((e) => e.year)));
  const [year, setYear] = useState<string | null>(null);
  const shown = years.filter((y) => !year || y === year);

  return (
    <div>
      <div className="sticky top-16 z-10 -mx-4 border-b border-hairline bg-canvas/90 px-4 py-3 backdrop-blur-xl md:-mx-6 md:px-6">
        <div role="group" aria-label={jp.filterLabel} className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {[null, ...years].map((y) => (
            <button
              key={y ?? "all"}
              type="button"
              aria-pressed={year === y}
              onClick={() => setYear(y)}
              className={`inline-flex h-11 shrink-0 items-center rounded-lg px-3 font-mono text-[13px] tnum transition-colors duration-200 ${
                year === y ? "bg-surface text-text ring-1 ring-hairline-strong" : "text-muted hover:text-text"
              }`}
            >
              {y ?? jp.allYears}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-12">
        {shown.map((y) => (
          <section key={y} aria-labelledby={`year-${y}`} className="grid gap-4 md:grid-cols-12 md:gap-6">
            <h3 id={`year-${y}`} className="font-mono text-[20px] tnum text-text md:col-span-2">
              {y}
            </h3>
            <ol className="space-y-6 md:col-span-10">
              {jp.entries
                .filter((e) => e.year === y)
                .map((e) => {
                  const Icon = kindIcon[e.kind];
                  return (
                    <li key={e.title} className="group flex gap-4">
                      <span className="icon-chip" aria-hidden="true">
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <div className="min-w-0">
                        <p className="t-label">
                          {jp.kindLabels[e.kind]} · {e.org}
                        </p>
                        <p className="mt-1 text-text">{e.title}</p>
                        <p className="measure mt-1 t-small text-muted">{e.text}</p>
                      </div>
                    </li>
                  );
                })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
