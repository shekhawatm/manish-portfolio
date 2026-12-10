"use client";

import { ArrowRight, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navCta, navItems, site, ui } from "@/content";
import { ThemeToggle } from "./ThemeToggle";

export const openPalette = () => window.dispatchEvent(new Event("open-palette"));

/** Sticky, 64px. The background blurs in after 8px of scroll. Below lg, the pages sit in a small menu. */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(true);
  const [menu, setMenu] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // A new page closes the menu.
  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    if (!menu) return;
    firstLinkRef.current?.focus({ preventScroll: true });
    const close = (refocus: boolean) => {
      setMenu(false);
      if (refocus) buttonRef.current?.focus({ preventScroll: true });
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close(false);
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && close(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
      wide.removeEventListener("change", onWide);
    };
  }, [menu]);

  return (
    <header ref={headerRef} className={`float-nav sticky top-0 z-40 ${scrolled || menu ? "is-scrolled" : ""}`}>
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
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setMenu((m) => !m)}
          aria-expanded={menu}
          aria-controls="mobile-menu"
          aria-label={menu ? ui.menuClose : ui.menuOpen}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:text-text lg:hidden"
        >
          {menu ? <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" /> : <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </nav>

      {menu && (
        <div id="mobile-menu" className="menu-sheet container-x pb-4 lg:hidden">
          <div className="window p-2">
            <p className="t-label px-3 pb-1 pt-2">{ui.menuLabel}</p>
            <ul>
              {navItems.map((n, i) => {
                const active = pathname === n.href;
                return (
                  <li key={n.href}>
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={n.href}
                      onClick={() => setMenu(false)}
                      aria-current={active ? "page" : undefined}
                      className={`press group flex min-h-12 items-center justify-between rounded-lg px-3 text-[16px] transition-colors duration-150 ${active ? "bg-hairline text-text" : "text-muted hover:bg-hairline hover:text-text"}`}
                    >
                      {n.label}
                      <ArrowRight className="h-4 w-4 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href={navCta.href} onClick={() => setMenu(false)} className="btn-gloss mt-2 flex h-12 w-full text-[15px]">
              {navCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
