"use client";

import { Award, Blocks, Compass, CornerDownLeft, Mail, Route, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroWindow as w } from "@/content";
import { LogoMark } from "../ui/LogoMark";
import { openPalette } from "../ui/Nav";

const icons = { route: Route, blocks: Blocks, compass: Compass, award: Award, mail: Mail } as const;

/** The hero's product shot: a launcher window whose rows are real links. */
export function HeroWindow() {
  const [active, setActive] = useState(0);
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)), []);

  return (
    <div className="window mx-auto w-full max-w-[760px] text-left">
      <button
        type="button"
        onClick={openPalette}
        className="flex h-14 w-full items-center gap-3 border-b border-hairline bg-surface px-4 text-left md:h-16 md:px-5"
      >
        <Search className="h-5 w-5 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
        <span className="flex-1 text-[16px] text-muted md:text-[18px]">
          {w.search}
          <span className="sr-only">. {w.openHint}</span>
        </span>
        <kbd className="keycap hidden sm:inline-flex" suppressHydrationWarning>
          {mac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      <div className="p-2">
        <p className="t-label px-3 pb-2 pt-2">{w.group}</p>
        <ul onMouseLeave={() => setActive(0)}>
          {w.items.map((it, i) => {
            const Icon = icons[it.icon as keyof typeof icons];
            const sel = i === active;
            const cls = `flex min-h-12 items-center gap-3 rounded-lg px-3 py-2 transition-colors duration-200 ${sel ? "bg-hairline" : ""}`;
            const inner = (
              <>
                <span className="app-tile h-8 w-8 shrink-0" style={{ background: it.tint }} aria-hidden="true">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-[15px] text-text">{it.title}</span>
                  <span className="ml-3 hidden truncate t-small text-muted sm:inline">{it.sub}</span>
                </span>
                <span className="t-small text-muted">{it.type}</span>
              </>
            );
            return (
              <li key={it.title} onMouseEnter={() => setActive(i)}>
                {it.href.startsWith("mailto:") ? (
                  <a href={it.href} className={cls} onFocus={() => setActive(i)}>
                    {inner}
                  </a>
                ) : (
                  <Link href={it.href} className={cls} onFocus={() => setActive(i)}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex h-11 items-center gap-3 border-t border-hairline bg-surface px-4" aria-hidden="true">
        <LogoMark className="h-5 w-5" />
        <span className="flex-1 truncate t-small text-muted">{w.footerLeft}</span>
        <span className="hidden items-center gap-2 t-small text-text sm:flex">
          {w.footerOpen}
          <kbd className="keycap">
            <CornerDownLeft className="h-3 w-3" strokeWidth={1.5} />
          </kbd>
        </span>
        <span className="hidden h-4 w-px bg-hairline-strong sm:block" />
        <span className="flex items-center gap-2 t-small text-muted">
          {w.footerActions}
          <kbd className="keycap" suppressHydrationWarning>
            {mac ? "⌘" : "Ctrl"}
          </kbd>
          <kbd className="keycap">K</kbd>
        </span>
      </div>
    </div>
  );
}
