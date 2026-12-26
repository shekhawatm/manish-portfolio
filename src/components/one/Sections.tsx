import { ArrowUpRight, LayoutDashboard, ScanSearch, Search, TextSearch, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { onePage as o, site, ui, work } from "@/content";
import { CompanyIcon } from "../ui/CompanyIcon";
import { ThemeToggle } from "../ui/ThemeToggle";
import { ToneTile } from "../ui/ToneTile";
import { HistoryChart } from "./HistoryChart";
import { KindWords } from "./KindWords";
import { StatCards } from "./StatCards";
import { ContactCard } from "./ContactCard";
import { ContactKeys } from "./ContactKeys";

const external = (href: string) => /^https?:\/\//.test(href);

/** Section title (Newsreader 20px) with an optional link on the right. */
function Head({ id, label, more }: { id: string; label: string; more?: { label: string; href: string } }) {
  return (
    <div className="sec-head">
      <h2 id={`${id}-title`} className="sec-title">
        {label}
      </h2>
      {more && (
        <Link href={more.href} className="row-link">
          {more.label}
        </Link>
      )}
    </div>
  );
}

/** The dashed lines either side of the column, on every page. */
export function SiteChrome() {
  return <div className="guides" aria-hidden="true" />;
}

export function OneHero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="col sec sec-hero">
      <div className="head-row">
        <span className="avatar-card">
          <Image src="/avatar-face.jpg" alt={o.photo.alt} width={192} height={192} loading="eager" className="h-full w-full object-cover" />
        </span>
        <ThemeToggle />
      </div>
      <h1 id="hero-title" className="hero-name mt-[52px]">
        {site.name}
      </h1>
      <p className="body mt-3">
        <b>{site.role}</b> {o.intro.at}{" "}
        <a href="https://fireflies.ai" target="_blank" rel="noopener noreferrer" className="u-link">
          {site.company}
          <span className="sr-only">{ui.newTab}</span>
        </a>
        .{" "}
        <span className="block">
          {o.intro.line} <b>{o.intro.key}</b>.
        </span>
      </p>
      <StatCards />
    </section>
  );
}

/** Three tools as plain rows: icon, name and one line. Built describes them all. */
export function OneWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="col sec">
      <Head id="work" label={o.work.label} more={{ label: o.work.seeAll.label, href: o.work.seeAll.href }} />
      <ul className="rows">
        {o.work.items.slice(0, 3).map((w) => (
          <li key={w.title}>
            <WorkLink href={w.href} className="row work-row-link">
              <ToneTile icon={WORK_ICON[w.shot] ?? Search} c="" />
              <span className="min-w-0 flex-1">
                <span className="row-title">{w.title}</span>
                <span className="row-sub">{w.outcome}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
            </WorkLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

const WORK_ICON: Record<string, LucideIcon> = { board: LayoutDashboard, xray: ScanSearch, sourcing: TextSearch };

function WorkLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (!external(href))
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">{ui.newTab}</span>
    </a>
  );
}

/** The latest three companies: icon, company, role and years. Journey has them all. */
export function OneExperience() {
  return (
    <section id="about" aria-labelledby="about-title" className="col sec">
      <Head id="about" label={o.experience.label} more={o.experience.more} />
      <ul className="rows">
        {work.slice(0, 3).map((w, i) => (
          <li key={w.org} className="row row-mid stagger" style={{ "--i": i } as React.CSSProperties}>
            <CompanyIcon org={w.org} />
            <span className="min-w-0 flex-1">
              <span className="row-title">{w.org}</span>
              <span className="row-sub">{w.role}</span>
            </span>
            <span className="row-meta tnum">{w.years}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Offer acceptance by year, led by how far it has moved. */
export function OneProof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="col sec">
      <Head id="proof" label={o.proof.idea} />
      <HistoryChart />
    </section>
  );
}

/** Two quotes, side by side. Praise has them all. */
export function OneKindWords() {
  return (
    <section id="kind" aria-labelledby="kind-title" className="col sec">
      <Head id="kind" label={o.kind.label} more={o.kind.more} />
      <KindWords />
    </section>
  );
}

/** The last thing on Home: how to reach me. */
export function OneContact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="col sec">
      <ContactCard />
      <ContactKeys />
    </section>
  );
}
