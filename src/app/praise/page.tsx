import { ArrowUpRight, Award, BadgeCheck } from "lucide-react";
import type { Metadata } from "next";
import { FredPose } from "@/components/ui/FredPose";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { fred, praisePage as pp, recognition, recommendations, ui } from "@/content";

export const metadata: Metadata = { title: pp.crumb, description: pp.lead, alternates: { canonical: "/praise" } };

export default function PraisePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={pp.crumb} title={pp.title} lead={pp.lead} art={<FredPose pose="hips" emoji={fred.badges.praise} priority className="w-[130px] md:w-[150px]" />} />

      <section aria-labelledby="awards" className="container-x pb-12 md:pb-16">
        <BlockTitle id="awards" title={pp.awardsTitle} />
        <ol className="mt-6 border-l border-hairline">
          {recognition.awards.map((a, i) => (
            <li key={a.title + a.date} className="reveal group relative flex gap-4 pb-6 pl-6 last:pb-0" style={{ "--i": Math.min(i, 6) } as React.CSSProperties}>
              <span className="absolute -left-[5px] top-3 h-[9px] w-[9px] rounded-full border border-hairline-strong bg-canvas" aria-hidden="true" />
              <span className="icon-chip" aria-hidden="true">
                <Award className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <div className="min-w-0">
                <p className="t-label tnum">
                  {a.date} · {a.org}
                </p>
                <p className="mt-1 text-text">{a.title}</p>
                <p className="measure mt-1 t-small text-muted">{a.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="quotes" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="quotes" title={pp.quotesTitle} lead={pp.quotesLead} />
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.items.map((q, i) => (
            <li key={q.name} className="reveal card flex h-full flex-col" style={{ "--i": i % 3 } as React.CSSProperties}>
              <figure className="flex h-full flex-col">
                <blockquote className="t-small text-text">“{q.quote}”</blockquote>
                <figcaption className="mt-auto pt-6">
                  <span className="block t-small text-text">{q.name}</span>
                  <span className="block t-small text-muted">
                    {q.role} · <span className="font-mono tnum">{q.year}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={recommendations.linkedin} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex min-h-11 items-center gap-1 text-ember">
          {pp.readAll}
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">{ui.newTab}</span>
        </a>
      </section>

      <section aria-labelledby="certs" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="certs" title={pp.certsTitle} />
        <ul className="reveal mt-6 grid gap-x-12 md:grid-cols-2">
          {recognition.certifications.map((c) => (
            <li key={c.title} className="group flex items-center gap-4 border-b border-hairline py-4">
              <span className="icon-chip" aria-hidden="true">
                <BadgeCheck className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-text">{c.title}</span>
                <span className="block t-small text-muted">{c.issuer}</span>
              </span>
              <span className="t-label tnum">{c.date}</span>
            </li>
          ))}
        </ul>
        <p className="reveal mt-6 t-small text-muted">
          <span className="t-label mr-2">{pp.publicationLabel}</span>
          {recognition.publication.title} · {recognition.publication.text}
        </p>
      </section>

      <UpNext from="/praise" />
    </main>
  );
}
