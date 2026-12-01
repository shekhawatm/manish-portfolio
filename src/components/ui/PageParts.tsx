import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { crumbs, upNext } from "@/content";

/** Every subpage opens the same way: mono breadcrumb, one headline, one line, optional art, on a lit band in the page's colour. */
export function PageHeader({ crumb, title, lead, art }: { crumb: string; title: string; lead: string; art?: React.ReactNode }) {
  return (
    <header className="container-x pb-8 pt-8 md:pb-12 md:pt-12">
      <div className={`page-band ${art ? "grid items-center gap-8 md:grid-cols-12" : ""}`}>
        <span className="page-band-streaks" aria-hidden="true" />
        <div className={art ? "md:col-span-8" : ""}>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 t-label">
              <li>
                <Link href="/" className="transition-colors duration-200 hover:text-text">
                  {crumbs.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-text">
                {crumb}
              </li>
            </ol>
          </nav>
          <h1 className="t-h2 mt-4">{title}</h1>
          <p className="measure mt-4 text-muted">{lead}</p>
        </div>
        {art && <div className="reveal mx-auto w-full max-w-[220px] md:col-span-4 md:max-w-[240px]">{art}</div>}
      </div>
    </header>
  );
}

/** A quieter heading for blocks inside a page. */
export function BlockTitle({ id, title, lead }: { id?: string; title: string; lead?: string }) {
  return (
    <div className="reveal">
      <h2 id={id} className="max-w-[40ch] text-[20px] font-semibold leading-[1.35] tracking-[-0.015em]">
        {title}
        {lead && <span className="font-normal text-muted"> {lead}</span>}
      </h2>
    </div>
  );
}

/** The single "Up next" card at the end of each subpage. */
export function UpNext({ from }: { from: string }) {
  const n = upNext.map[from];
  if (!n) return null;
  return (
    <div className="container-x pb-16 md:pb-24">
      <Link href={n.href} className="reveal card lift spotlight group flex items-center justify-between gap-6">
        <span>
          <span className="t-label block">{upNext.label}</span>
          <span className="t-card mt-2 block">{n.title}</span>
          <span className="mt-1 block t-small text-muted">{n.text}</span>
        </span>
        <span className="icon-chip">
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
