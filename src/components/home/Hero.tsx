import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { heroWindow, homeHero } from "@/content";
import { mailto } from "@/lib/site";
import { LocalTime } from "../ui/LocalTime";
import { FredPose } from "../ui/FredPose";
import { CompanyWall } from "./CompanyWall";
import { HeroOwl } from "./HeroOwl";
import { HeroWindow } from "./HeroWindow";

/** Centred hero on a lit stage, with the command window as its product shot. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative -mt-20 overflow-hidden md:-mt-24">
      <div className="light-fan" aria-hidden="true" />
      <div className="light-core" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="container-x relative pb-16 pt-36 text-center md:pb-24 md:pt-48">
        <p className="inline-flex min-h-8 items-center gap-2 rounded-full border border-hairline bg-canvas/60 px-3 t-small text-muted backdrop-blur">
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
        <p className="measure mx-auto mt-6 text-[17px] text-text/80 md:text-[18px]">{homeHero.sub}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={mailto} className="btn-gloss h-11 px-5 text-[15px]">
            <Mail className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            {homeHero.primary.label}
          </a>
          <Link
            href={homeHero.secondary.href}
            className="group inline-flex h-11 items-center gap-2 rounded-[10px] px-4 text-[15px] text-text transition-colors duration-200 hover:text-ember"
          >
            {homeHero.secondary.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-4 hidden items-center justify-center gap-2 t-small text-muted sm:flex" aria-hidden="true">
          {heroWindow.caption} <kbd className="keycap">⌘</kbd>
          <kbd className="keycap">K</kbd> {heroWindow.captionAfter}
        </p>

        <div className="reveal panel-in relative mx-auto mt-20 max-w-[760px] md:mt-28">
          {/* Ollie perches on the window's top edge */}
          <HeroOwl className="absolute -top-[64px] right-6 z-10 block h-[76px] w-[76px] md:right-10" />
          <HeroWindow />
          {/* Fred leans on the window's other corner, calendar ready for a chat */}
          <FredPose pose="cal" fit="height" className="!absolute -bottom-6 -left-24 z-10 hidden h-[150px] lg:block" />
        </div>

        <CompanyWall />
      </div>
    </section>
  );
}
