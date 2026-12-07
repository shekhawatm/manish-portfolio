"use client";

import { journey } from "@/content";
import { popLogo } from "@/lib/pop";
import { CompanyLogo } from "../ui/CompanyLogo";

/**
 * The companies I've hired for and alongside, on a slow marquee that pauses under
 * the pointer or keyboard focus. Each logo lifts and tilts on hover and does a
 * springy bounce on click. With reduced motion it is a still, wrapped row.
 */
export function CompanyWall() {
  const row = journey.companies;
  const item = (c: string, copy: boolean) => (
    <li key={(copy ? "b-" : "a-") + c} className={copy ? "marquee-copy shrink-0" : "shrink-0"} aria-hidden={copy || undefined}>
      <button
        type="button"
        tabIndex={copy ? -1 : undefined}
        aria-label={copy ? undefined : c}
        onClick={(e) => popLogo(e.currentTarget)}
        className="logo-chip group"
      >
        <CompanyLogo name={c} className="logo-live h-8 w-8 text-[13px]" />
        <span className="whitespace-nowrap text-[14px] text-muted transition-colors duration-150 group-hover:text-text">{c}</span>
      </button>
    </li>
  );
  return (
    <div className="reveal mt-20 md:mt-28">
      <p className="t-label">{journey.logoRowTitle}</p>
      <div className="marquee mt-6">
        <ul className="marquee-track">
          {row.map((c) => item(c, false))}
          {/* a second copy makes the loop seamless; hidden from assistive tech */}
          {row.map((c) => item(c, true))}
        </ul>
      </div>
    </div>
  );
}
