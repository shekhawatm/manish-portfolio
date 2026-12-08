"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navCta, navItems, site, ui } from "@/content";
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
    <header className={`float-nav sticky top-0 z-40 ${scrolled ? "is-scrolled" : ""}`}>
      <nav aria-label="Main" className="container-x flex h-16 items-center gap-1">
        <Link href="/" aria-label={ui.homeLabel} className="mr-auto inline-flex min-h-11 items-center gap-3 rounded-lg pr-2">
          <Image src="/avatar-face.jpg" alt="" width={28} height={28} priority className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-hairline-strong" />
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
                  className={`inline-flex h-11 items-center px-3 text-[14px] transition-colors duration-150 ${active ? "text-text" : "text-muted hover:text-text"}`}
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
          className="btn-gloss relative ml-2 hidden h-9 shrink-0 whitespace-nowrap px-4 text-[14px] after:absolute after:-inset-y-1 after:inset-x-0 after:content-[''] sm:inline-flex"
        >
          {navCta.label}
        </Link>
      </nav>
    </header>
  );
}
