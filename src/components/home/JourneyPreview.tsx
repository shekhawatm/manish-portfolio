import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { journeyPreview as j } from "@/content";
import { PlayArt, WorldArt } from "../ui/Illustrations";
import { SectionHeader } from "../ui/SectionHeader";

export function JourneyPreview() {
  return (
    <section id="journey-preview" aria-labelledby="journey-preview-title" className="section border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="journey-preview" label={j.label} title={j.title} lead={j.lead} />
        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <ol className="relative border-l border-hairline">
              {j.rows.map((r, i) => (
                <li key={r.year + r.title} className="reveal relative pb-6 pl-6 last:pb-0" style={{ "--i": i } as React.CSSProperties}>
                  <span
                    className={`absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-hairline-strong ${i === 0 ? "bg-ember" : "bg-canvas"}`}
                    aria-hidden="true"
                  />
                  <p className="t-label tnum">{r.year}</p>
                  <p className="mt-1 text-text">{r.title}</p>
                  <p className="t-small text-muted">{r.org}</p>
                </li>
              ))}
            </ol>
            <Link href={j.link.href} className="group mt-8 inline-flex min-h-11 items-center gap-2 text-ember">
              {j.link.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <figure className="reveal lg:col-span-5 lg:pt-6" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="mx-auto max-w-[420px]">
              <PlayArt label={j.illustrationLabel}>
                <WorldArt label={j.illustrationLabel} />
              </PlayArt>
            </div>
            <figcaption className="mt-6 text-center t-small text-muted">{j.illustrationCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
