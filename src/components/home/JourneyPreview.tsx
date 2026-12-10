import { ArrowRight, Globe2 } from "lucide-react";
import Link from "next/link";
import { journeyPage as jp, journeyPreview as j } from "@/content";
import { SectionHeader } from "../ui/SectionHeader";

export function JourneyPreview() {
  return (
    <section id="journey-preview" data-mood="teal" aria-labelledby="journey-preview-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="journey-preview" label={j.label} title={j.title} lead={j.lead} />
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <ol className="relative border-l border-hairline">
              {j.rows.map((r, i) => (
                <li key={r.year + r.title} className="reveal relative pb-5 pl-6 last:pb-0 md:pb-6" style={{ "--i": i } as React.CSSProperties}>
                  <span
                    className={`absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-hairline-strong ${i === 0 ? "bg-ember" : "bg-canvas"}`}
                    aria-hidden="true"
                  />
                  <p className="flex items-center gap-2 t-label tnum">
                    {r.year}
                    {i === 0 && <span className="now-pill">{jp.nowLabel}</span>}
                  </p>
                  <p className="mt-1 text-text">{r.title}</p>
                  {/* the heading already names Fireflies.ai, so only another company is shown */}
                  {r.org !== "Fireflies.ai" && <p className="t-small text-muted">{r.org}</p>}
                </li>
              ))}
            </ol>
            <Link href={j.link.href} className="group mt-6 inline-flex min-h-11 items-center gap-2 text-ember md:mt-8">
              {j.link.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div className="reveal card reach-card self-start lg:col-span-5" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="flex items-center gap-3">
              <span className="icon-chip">
                <Globe2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="t-label">{j.reachLabel}</p>
            </div>
            <p className="mt-6 text-[56px] font-semibold leading-none tracking-[-0.04em] text-text">{j.reachStat}</p>
            <p className="mt-2 text-text">{j.reachStatLabel}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {j.regions.map((r) => (
                <li key={r} className="rounded-full border border-hairline bg-surface px-3 py-1 t-small text-text">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
