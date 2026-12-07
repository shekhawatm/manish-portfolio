import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { heroWindow, homeHero, ollie } from "@/content";
import { mailto } from "@/lib/site";
import { LocalTime } from "../ui/LocalTime";
import { OllieSpot } from "../ui/OllieSpot";
import { CompanyWall } from "./CompanyWall";
import { HeroWindow } from "./HeroWindow";

/** Centred hero: one status line, one headline, one sentence, two buttons, then the command window. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container-x relative pb-16 pt-36 text-center md:pb-24 md:pt-44">
        <p className="inline-flex items-center gap-2 t-small text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
          <span className="text-text">{homeHero.status}</span>
          <span aria-hidden="true">·</span>
          <LocalTime /> {homeHero.timeSuffix}
        </p>

        <h1 id="hero-title" className="t-hero mx-auto mt-6">
          {homeHero.headline.map((line, i) => (
            <span key={line} className={`line-in ${i === 1 ? "text-muted" : ""}`}>
              {line}
            </span>
          ))}
        </h1>
        <p className="measure mx-auto mt-6 text-[17px] text-muted md:text-[19px]">{homeHero.sub}</p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={mailto} className="btn-gloss h-11 px-5 text-[15px]">
            <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {homeHero.primary.label}
          </a>
          <Link href={homeHero.secondary.href} className="btn-ghost group h-11 px-5 text-[15px]">
            {homeHero.secondary.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-5 hidden items-center justify-center gap-1.5 t-small text-muted sm:flex" aria-hidden="true">
          {heroWindow.caption} <kbd className="keycap">⌘</kbd>
          <kbd className="keycap">K</kbd> {heroWindow.captionAfter}
        </p>

        <div className="reveal relative mx-auto mt-20 max-w-[720px] md:mt-24">
          {/* Ollie perches on the window's top edge and follows your cursor */}
          <OllieSpot mood={ollie.spots.hero} follow className="!absolute -top-[68px] right-6 z-10 w-[80px] md:right-10" />
          <HeroWindow />
        </div>

        <CompanyWall />
      </div>
    </section>
  );
}
