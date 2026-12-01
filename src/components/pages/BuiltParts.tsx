"use client";

import { ArrowRightLeft, BookOpen, Compass, FileText, Gauge, Kanban, Network, Send, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { builtPage as bp, ui, type BuiltCategory, type PanelKey } from "@/content";
import { CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel } from "../ui/Panels";

const panelFor: Record<PanelKey, () => React.ReactElement> = { board: CandidateBoard, sourcing: SourcingPanel, trial: TrialPanel, payroll: PayrollPanel };
const iconFor: Record<string, typeof Kanban> = { kanban: Kanban, file: FileText, book: BookOpen, compass: Compass, send: Send, gauge: Gauge, network: Network, sparkles: Sparkles, handover: ArrowRightLeft };

/** Filter chips, featured tools with their product panels, then a compact grid for the rest. */
export function BuiltBrowser() {
  const [cat, setCat] = useState<BuiltCategory | null>(null);
  // cards re-mounted by a filter change skip the scroll reveal and show at once
  useEffect(() => {
    if (cat !== null) document.querySelectorAll(".panel-in:not(.in)").forEach((el) => el.classList.add("in"));
  }, [cat]);
  const featured = bp.featured.filter((f) => !cat || f.category === cat);
  const more = bp.more.filter((m) => !cat || m.category === cat);
  const chip = (on: boolean) =>
    `inline-flex h-11 min-w-11 items-center justify-center rounded-lg px-3 t-small transition-colors duration-200 ${on ? "bg-surface text-text ring-1 ring-hairline-strong" : "text-muted hover:text-text"}`;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={bp.filterLabel} className="-mx-1 flex flex-wrap gap-1">
          <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)} className={chip(cat === null)}>
            {bp.all}
          </button>
          {bp.categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>
              {c}
            </button>
          ))}
        </div>
        <p className="t-label">{ui.illustrative}</p>
      </div>

      {featured.length > 0 && (
        <section aria-labelledby="featured" className="mt-8">
          <h2 id="featured" className="sr-only">
            {bp.featuredTitle}
          </h2>
          <ul className="grid gap-6 lg:grid-cols-2">
            {featured.map((f) => {
              const Panel = panelFor[f.panel];
              return (
                <li key={f.title} className="flex h-full flex-col">
                  <div className="reveal panel-in flex-1">
                    <Panel />
                  </div>
                  <p className="t-label mt-4">{f.category}</p>
                  <h3 className="t-card mt-1">{f.title}</h3>
                  <p className="mt-1 t-small text-muted">{f.text}</p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {more.length > 0 && (
        <section aria-labelledby="more" className="mt-12 border-t border-hairline pt-12">
          <h2 id="more" className="t-card">
            {bp.moreTitle}
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => {
              const Icon = iconFor[m.icon] ?? Kanban;
              return (
                <li key={m.title} className="card lift spotlight group flex h-full flex-col">
                  <span className="icon-chip">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <p className="t-label mt-4">{m.category}</p>
                  <h3 className="t-card mt-1">{m.title}</h3>
                  <p className="mt-2 t-small text-muted">{m.text}</p>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
