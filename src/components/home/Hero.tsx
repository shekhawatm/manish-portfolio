import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { builtPreview, homeHero } from "@/content";
import { mailto } from "@/lib/site";
import { PipelineArt } from "../ui/Illustrations";
import { LocalTime } from "../ui/LocalTime";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="ember-glow" aria-hidden="true" />
      <div className="container-x relative pb-12 pt-12 text-center md:pb-16 md:pt-20">
        <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-hairline bg-surface px-3 t-small text-muted">
          <span className="h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
          <span className="text-text">{homeHero.status}</span>
          <span aria-hidden="true">·</span>
          <LocalTime /> {homeHero.timeSuffix}
        </p>

        <h1 id="hero-title" className="t-hero mx-auto mt-6">
          {homeHero.headline.map((line, i) => (
            <span key={line} className="line-in" style={{ "--i": i } as React.CSSProperties}>
              {line}
            </span>
          ))}
        </h1>
        <p className="measure mx-auto mt-6 text-muted">{homeHero.sub}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={mailto}
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-ember px-6 font-semibold text-on-ember transition-[filter] duration-200 hover:brightness-110"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {homeHero.primary.label}
          </a>
          <Link
            href={homeHero.secondary.href}
            className="group inline-flex h-12 items-center gap-2 rounded-xl border border-hairline-strong bg-surface px-6 text-text transition-colors duration-200 hover:border-ember"
          >
            {homeHero.secondary.label}
            <ArrowRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>

        <div className="reveal mx-auto mt-12 max-w-[960px] md:mt-16">
          <PipelineArt label={homeHero.illustrationLabel} stages={builtPreview.board.columns} />
        </div>
      </div>
    </section>
  );
}
