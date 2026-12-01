"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navCta, navItems, site, ui } from "@/content";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";

export const openPalette = () => window.dispatchEvent(new Event("open-palette"));

/** Sticky, 64px. The background blurs in after 8px of scroll. */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(true);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-4 md:pt-4">
      <nav
        aria-label="Main"
        className={`float-nav mx-auto flex h-16 max-w-[1168px] items-center gap-2 pl-3 pr-3 transition-shadow duration-[320ms] md:pl-4 ${scrolled ? "" : "!shadow-[var(--card-shadow)]"}`}
      >
        <Link href="/" aria-label={ui.homeLabel} className="mr-auto inline-flex min-h-11 items-center gap-3 rounded-lg pr-2">
          {/* avatar with the site mark as a small badge */}
          <span className="relative inline-flex h-9 w-9 shrink-0">
            <Image src="/avatar-face.jpg" alt="" width={36} height={36} priority className="h-9 w-9 rounded-full object-cover ring-1 ring-hairline-strong" />
            <LogoMark className="absolute -bottom-1 -right-1 h-4 w-4 drop-shadow" />
          </span>
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-[-0.01em]">{site.name}</span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {navItems.map((n) => {
            const active = pathname === n.href;
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-11 items-center px-3 text-[15px] transition-colors duration-200 ${active ? "text-text" : "text-muted hover:text-text"}`}
                >
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={openPalette}
          aria-keyshortcuts="Meta+K Control+K"
          title={ui.paletteTitle}
          className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-lg px-2 text-muted transition-colors duration-200 hover:text-text"
        >
          <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">{ui.paletteLabel}</span>
          <kbd className="keycap hidden sm:inline-flex" suppressHydrationWarning>
            {mac ? "⌘K" : "Ctrl K"}
          </kbd>
        </button>
        <ThemeToggle />
        <Link
          href={navCta.href}
          className="btn-gloss hidden h-9 shrink-0 whitespace-nowrap px-4 text-[14px] sm:inline-flex"
        >
          {navCta.label}
        </Link>
      </nav>
    </header>
  );
}
