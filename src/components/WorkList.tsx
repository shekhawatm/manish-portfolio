"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { journey, work } from "@/content";

const ease = [0.22, 1, 0.36, 1] as const;

/** The roles from the timeline that belong to one company row. */
const rolesFor = (org: string) => journey.roles.filter((r) => r.org.includes(org) || r.title.includes(org));

/**
 * "At a glance": one row per company. Each row opens in place to show every role
 * held there, with what was done and the results, so a click always shows more.
 */
export function WorkList() {
  // the current role starts open, so it's clear the rows expand
  const [open, setOpen] = useState<string | null>(work[0].org);

  return (
    <div className="mb-16">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">At a glance</p>
        <p className="text-xs text-muted">Tap a company to see the roles and results</p>
      </div>
      <ul className="mt-4 border-t border-line">
        {work.map((w, i) => {
          const isOpen = open === w.org;
          const roles = rolesFor(w.org);
          const panelId = `work-${i}`;
          return (
            <motion.li
              key={w.org + w.years}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease }}
              className="border-b border-line"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : w.org)}
                className="group relative flex w-full items-center gap-4 py-4 text-left"
              >
                {/* hover wash that slides in from the left */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 -left-3 -right-3 origin-left rounded-xl bg-card transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    isOpen ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  style={{ background: w.color }}
                >
                  {w.mark}
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block font-medium">{w.org}</span>
                  <span className="block text-sm text-muted">
                    {w.role}
                    {roles.length > 1 && <span className="text-accent"> · {roles.length} roles</span>}
                  </span>
                </span>
                <span className="relative shrink-0 font-mono text-xs text-muted sm:text-sm">{w.years}</span>
                <span
                  aria-hidden="true"
                  className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-transform duration-300 group-hover:border-accent/50 ${
                    isOpen ? "rotate-90 bg-accent-soft" : ""
                  }`}
                >
                  →
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <ol className="relative mb-5 ml-[18px] space-y-5 border-l-2 pl-6 pt-1" style={{ borderColor: w.color }}>
                      {roles.map((r, j) => (
                        <motion.li
                          key={r.title + r.years}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay: 0.08 + j * 0.06, ease }}
                          className="relative"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 bg-paper"
                            style={{ borderColor: w.color }}
                          />
                          <p className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-accent">
                            {r.years}
                            {"current" in r && r.current && (
                              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-700 dark:text-emerald-300">Now</span>
                            )}
                          </p>
                          <p className="mt-1 font-serif text-lg font-medium leading-snug">{r.title}</p>
                          {r.org !== w.org && <p className="text-sm text-muted">{r.org}</p>}
                          <p className="mt-2 max-w-2xl leading-relaxed text-muted">{r.text}</p>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {r.tags.map((t) => (
                              <li key={t} className="rounded-full bg-accent-2-soft px-3 py-1 text-xs font-medium text-accent-2">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </motion.li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
