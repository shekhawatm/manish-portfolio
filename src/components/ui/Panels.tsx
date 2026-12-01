import { builtPreview } from "@/content";

/**
 * Product panels: HTML/CSS mock-ups of tools, in a window frame with three dots,
 * a toolbar and a content area. All data is fake and generic.
 */
export function Window({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`window spotlight relative flex flex-col ${className}`}>
      <div className="flex h-11 items-center gap-3 border-b border-hairline bg-surface px-4">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
        </span>
        <span className="t-small text-muted">{title}</span>
      </div>
      {children}
    </div>
  );
}

/** 1. Candidate board: five columns of initials only. */
export function CandidateBoard() {
  const b = builtPreview.board;
  return (
    <Window title={b.title} className="h-full">
      <div className="flex items-center justify-between gap-4 border-b border-hairline px-4 py-3">
        <span className="t-small text-text">{b.role}</span>
        <span className="t-label">{b.cards.flat().length} {b.countLabel}</span>
      </div>
      <div className="grid flex-1 grid-cols-5 gap-2 p-3 sm:gap-3 sm:p-4" aria-hidden="true">
        {b.columns.map((col, i) => (
          <div key={col} className="min-w-0">
            <p className="truncate pb-2 font-mono text-[10px] uppercase tracking-[0.02em] text-muted sm:text-[11px] sm:tracking-[0.08em]">{col}</p>
            <div className="space-y-2">
              {b.cards[i].map((c) => (
                <div key={c} className="flex items-center gap-2 rounded-lg border border-hairline bg-surface p-2">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] ${
                      i === b.columns.length - 1 ? "bg-ember text-on-ember" : "bg-sunk text-muted"
                    }`}
                  >
                    {c}
                  </span>
                  <span className="hidden h-1.5 flex-1 rounded-full bg-hairline-strong md:block" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-hairline px-4 py-3" aria-hidden="true">
        <p className="pb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{b.activityLabel}</p>
        <ul className="space-y-2">
          {b.activity.map((a) => (
            <li key={a.who + a.when} className="flex items-center gap-3 text-[13px] text-muted">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface font-mono text-[9px] text-text">{a.who}</span>
              <span className="flex-1 truncate">{a.text}</span>
              <span className="font-mono tnum">{a.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </Window>
  );
}
