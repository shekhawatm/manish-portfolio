"use client";

import { ArrowRightLeft, ArrowUpRight, BookOpen, Bot, Braces, CalendarDays, ChartLine, ClipboardCheck, Compass, FileText, Flame, Gauge, Inbox, Kanban, ListFilter, MessageSquare, Network, Scale, ScanSearch, Send, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { builtPage as bp, ui, type BuiltCategory, type PanelKey } from "@/content";
import { CandidateBoard, PayrollPanel, SourcingPanel, TrialPanel } from "../ui/Panels";

const panelFor: Record<PanelKey, () => React.ReactElement> = { board: CandidateBoard, sourcing: SourcingPanel, trial: TrialPanel, payroll: PayrollPanel };
const iconFor: Record<string, typeof Kanban> = { kanban: Kanban, file: FileText, book: BookOpen, compass: Compass, send: Send, gauge: Gauge, network: Network, sparkles: Sparkles, handover: ArrowRightLeft, xray: ScanSearch, braces: Braces, bot: Bot, chart: ChartLine, flame: Flame, filter: ListFilter, inbox: Inbox, message: MessageSquare, clipboard: ClipboardCheck, calendar: CalendarDays, scale: Scale };

/** Filter chips, featured tools with their product panels, then a compact grid for the rest. */
export function BuiltBrowser() {
  const [cat, setCat] = useState<BuiltCategory | null>(null);
  // cards re-mounted by a filter change skip the scroll reveal and show at once
  useEffect(() => {
    if (cat !== null) document.querySelectorAll(".panel-in:not(.in)").forEach((el) => el.classList.add("in"));
  }, [cat]);
  const featured = bp.featured.filter((f) => !cat || f.category === cat);
  const more = bp.more.filter((m) => !cat || m.category === cat);
  const live = bp.live.filter((l) => !cat || l.category === cat);
  const linkCls =
    "inline-flex h-11 items-center gap-1 rounded-lg border border-hairline bg-surface px-4 t-small text-text transition-colors duration-200 hover:border-ember";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label={bp.filterLabel} className="segmented scroll-fade max-w-full overflow-x-auto [scrollbar-width:none]">
          <button type="button" aria-pressed={cat === null} onClick={() => setCat(null)} className="press">
            {bp.all}
          </button>
          {bp.categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className="press">
              {c}
            </button>
          ))}
        </div>
      </div>

      {live.length > 0 && (
        <section aria-labelledby="live" className="mt-8">
          <h2 id="live" className="t-card">
            {bp.liveTitle}
          </h2>
          <p className="mt-1 t-small text-muted">{bp.liveLead}</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {live.map((l) => {
              const Icon = iconFor[l.icon] ?? Compass;
              return (
                <li key={l.title} className="card lift spotlight group flex h-full flex-col">
                  <span className="icon-chip">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <p className="t-label mt-4">{l.category}</p>
                  <h3 className="t-card mt-1">{l.title}</h3>
                  <p className="mt-2 t-small text-muted">{l.text}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {bp.tryIt}
                      <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">
                        {l.title}, {ui.newTab}
                      </span>
                    </a>
                    <a href={l.repo} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      {bp.code}
                      <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">
                        {l.title} on GitHub, {ui.newTab}
                      </span>
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {featured.length > 0 && (
        <section aria-labelledby="featured" className="mt-12 border-t border-hairline pt-12">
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
          {/* one quiet directory: rows with hairlines, two columns on wide screens. Not links, so no hover lift. */}
          <ul className="reveal card mt-6 grid overflow-hidden p-0! lg:grid-cols-2">
            {more.map((m, i) => {
              const Icon = iconFor[m.icon] ?? Kanban;
              return (
                <li
                  key={m.title}
                  className={`flex items-start gap-3 border-hairline px-5 py-4 ${i > 0 ? "border-t" : ""} ${i === 1 ? "lg:border-t-0" : ""} ${i % 2 === 0 ? "lg:border-r" : ""}`}
                >
                  <span className="icon-chip mt-0.5 shrink-0">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[15px] font-medium tracking-[-0.01em] text-text">{m.title}</h3>
                      <p className="shrink-0 t-label">{m.category}</p>
                    </div>
                    <p className="mt-1 t-small text-muted">{m.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
