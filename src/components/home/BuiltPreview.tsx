import { ArrowRight, ArrowUpRight, Bot, Braces, CalendarDays, FileText, Inbox, ListFilter, MessageSquare, ScanSearch, Search, Wallet } from "lucide-react";
import Link from "next/link";
import { builtPreview as b, builtPage, ui } from "@/content";
import { CandidateBoard } from "../ui/Panels";
import { SectionHeader } from "../ui/SectionHeader";

const icons = { search: Search, wallet: Wallet, file: FileText, bot: Bot } as const;
const liveIcons = { xray: ScanSearch, braces: Braces } as const;
const botIcons = { filter: ListFilter, inbox: Inbox, message: MessageSquare, calendar: CalendarDays } as const;

export function BuiltPreview() {
  return (
    <section id="built-preview" data-mood="green" aria-labelledby="built-preview-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="built-preview" label={b.label} title={b.title} lead={b.lead} />
        <div className="mt-8 grid gap-3 sm:gap-6 lg:grid-cols-12">
          <div className="reveal lg:col-span-8 lg:h-full">
            <CandidateBoard />
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6 lg:col-span-4 lg:grid-cols-1">
            {b.tools.map((t, i) => {
              const Icon = icons[t.icon as keyof typeof icons];
              return (
                <li key={t.title} className="reveal card lift spotlight group grid h-full grid-cols-[auto_1fr] content-start gap-x-3 p-4! sm:flex sm:flex-col sm:p-5! md:p-6!" style={{ "--i": i + 1 } as React.CSSProperties}>
                  <span className="icon-chip row-span-2">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="t-card sm:mt-4">{t.title}</h3>
                  <p className="mt-1 t-small text-muted sm:mt-2">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-6 t-small text-muted">{b.botsLead}</p>
        <ul aria-label={b.botsLabel} className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {b.bots.map((t, i) => {
            const Icon = botIcons[t.icon as keyof typeof botIcons] ?? Bot;
            return (
              <li key={t.title} className="reveal card lift spotlight group grid h-full grid-cols-[auto_1fr] content-start gap-x-3 p-4! sm:flex sm:flex-col sm:p-5! md:p-6!" style={{ "--i": i + 1 } as React.CSSProperties}>
                <span className="icon-chip row-span-2">
                  <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="t-card sm:mt-4">{t.title}</h3>
                <p className="mt-1 t-small text-muted sm:mt-2">{t.text}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 t-small text-muted">{builtPage.liveLead}</p>
        <ul aria-label={b.liveLabel} className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-6">
          {builtPage.live.map((l, i) => {
            const Icon = liveIcons[l.icon as keyof typeof liveIcons] ?? Search;
            return (
              <li key={l.title} className="reveal card lift spotlight group relative flex items-start gap-4" style={{ "--i": i + 1 } as React.CSSProperties}>
                <span className="icon-chip shrink-0">
                  <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="t-label">{b.liveLabel}</p>
                  <h3 className="t-card mt-1">
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 after:absolute after:inset-0 after:content-['']">
                      {l.title}
                      <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                      <span className="sr-only">{ui.newTab}</span>
                    </a>
                  </h3>
                  <p className="mt-2 t-small text-muted">{l.text}</p>
                  <a href={l.repo} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-3 inline-flex min-h-11 items-center gap-1 t-small text-muted transition-colors duration-200 hover:text-text">
                    {builtPage.code}
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">
                      {l.title} on GitHub, {ui.newTab}
                    </span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href={b.link.href} className="group mt-8 inline-flex min-h-11 items-center gap-2 text-ember">
          {b.link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
