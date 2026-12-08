"use client";

import { useRef, useState } from "react";
import { journey, journeyPage as jp, work} from "@/content";
import { popLogo } from "@/lib/pop";
import { CompanyLogo } from "../ui/CompanyLogo";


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
  const rs = roles(w.org);
  const one = rs.length === 1 ? rs[0] : null;
  // a role shared by two companies (the agency years) says so, so each card stays accurate
  const shared = one && one.org.includes(" · ") ? `${jp.sharedRole} ${one.org.replace(" · ", " and ")}, ${one.years}` : null;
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
            onClick={(e) => {
              setActive(i);
              popLogo(e.currentTarget);
            }}
            onKeyDown={(e) => onKey(e, i)}
            className={`logo-hover inline-flex h-11 items-center gap-2 rounded-lg px-3 t-small transition-colors duration-200 ${
              i === active ? "bg-surface text-text ring-1 ring-hairline-strong" : "text-muted hover:text-text"
            }`}
          >
            <CompanyLogo name={c.org} tint={c.color} mark={c.mark} className="logo-live h-6 w-6 text-[10px]" />
            {c.org}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="card mt-4 md:p-8!">
        {/* header: who, what, when */}
        <div className="flex items-start gap-4">
          <CompanyLogo name={w.org} tint={w.color} mark={w.mark} className="h-12 w-12 text-[16px]" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="t-card">{w.org}</p>
              <span className="tnum rounded-full border border-hairline px-2.5 py-0.5 t-small text-muted">{w.years}</span>
            </div>
            <p className="mt-1 t-small text-muted">{w.role}</p>
          </div>
        </div>
        {one ? (
          // one role: what the work was, without repeating the title
          <div className="mt-6 border-t border-hairline pt-6">
            {shared && <p className="t-label mb-2">{shared}</p>}
            <p className="max-w-[68ch] text-text">{one.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {one.tags.map((t) => (
                <li key={t} className="rounded-full border border-hairline bg-sunk px-2.5 py-0.5 t-small text-muted">{t}</li>
              ))}
            </ul>
          </div>
        ) : (
          // several roles: the climb, newest first
          <div className="mt-6 border-t border-hairline pt-6">
            <p className="t-label">{jp.rolesLabel}</p>
            <ol className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {rs.map((r) => (
                <li key={r.title + r.years} className="border-l-2 pl-3" style={{ borderColor: r.current ? w.color : "var(--hairline-strong)" }}>
                  <p className="flex items-center gap-2 t-label tnum">
                    {r.years}
                    {r.current && <span className="rounded-full px-1.5 text-[10px] font-semibold uppercase tracking-wider" style={{ color: w.color, background: `color-mix(in srgb, ${w.color} 14%, transparent)` }}>{jp.nowLabel}</span>}
                  </p>
                  <p className="mt-1 text-text">{r.title}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

/** Changelog grouped by year, with a sticky year filter. */
export function Changelog() {
  const years = Array.from(new Set(jp.entries.map((e) => e.year)));
  const [year, setYear] = useState<string | null>(null);
  const shown = years.filter((y) => !year || y === year);

  return (
    <div>
      <div className="sticky top-16 z-10 -mx-4 border-b border-hairline bg-canvas px-4 py-2 md:-mx-6 md:px-6">
        <div role="group" aria-label={jp.filterLabel} className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {[null, ...years].map((y) => (
            <button
              key={y ?? "all"}
              type="button"
              aria-pressed={year === y}
              onClick={() => setYear(y)}
              className={`inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-lg px-3 text-[14px] tnum transition-colors duration-200 ${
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
            <h3 id={`year-${y}`} className="text-[20px] font-semibold tracking-[-0.02em] tnum text-text md:col-span-2">
              {y}
            </h3>
            <ol className="space-y-6 md:col-span-10">
              {jp.entries
                .filter((e) => e.year === y)
                .map((e) => {
                  return (
                    <li key={e.title} className="group flex gap-4 border-b border-hairline pb-6 last:border-b-0 last:pb-0">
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
