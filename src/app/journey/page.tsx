import type { Metadata } from "next";
import { Changelog, CompanyTabs } from "@/components/pages/JourneyParts";
import { PlayArt, TreeArt } from "@/components/ui/Illustrations";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { engine, journey, journeyPage as jp } from "@/content";

export const metadata: Metadata = { title: jp.crumb, description: jp.lead, alternates: { canonical: "/journey" } };

export default function JourneyPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={jp.crumb} title={jp.title} lead={jp.lead} />

      <section aria-labelledby="companies" className="container-x pb-12 md:pb-16">
        <BlockTitle id="companies" title={jp.companiesTitle} />
        <div className="mt-6">
          <CompanyTabs />
        </div>
      </section>

      <section aria-labelledby="changelog" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="changelog" title={jp.timelineTitle} lead={jp.timelineLead} />
        <div className="mt-6">
          <Changelog />
        </div>
      </section>

      <section aria-labelledby="offsites" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="offsites" title={jp.offsitesTitle} />
        <ul className="reveal mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-hairline bg-surface md:grid-cols-4">
          {jp.offsites.map((o, i) => (
            <li
              key={o.place}
              className={`p-5 ${i % 2 === 1 ? "border-l border-hairline" : ""} ${i > 1 ? "border-t border-hairline md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <p className="t-label tnum">{o.year}</p>
              <p className="mt-2 text-text">{o.place}</p>
              <p className="t-small text-muted">{o.country}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="teams" className="container-x border-t border-hairline py-12 md:py-16">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <BlockTitle id="teams" title={jp.teamsTitle} lead={jp.teamsLead} />
            <ul className="reveal mt-6 flex flex-wrap gap-2">
              {jp.teams.map((t) => (
                <li key={t} className="rounded-lg border border-hairline bg-surface px-3 py-2 t-small text-text">
                  {t}
                </li>
              ))}
            </ul>
            <h3 className="reveal t-label mt-8">{jp.countriesTitle}</h3>
            <ul className="reveal mt-3 flex flex-wrap gap-x-3 gap-y-1 t-small text-muted">
              {engine.countries.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div className="reveal mx-auto w-full max-w-[280px] md:col-span-4">
            <PlayArt label={jp.treeLabel}>
              <TreeArt label={jp.treeLabel} />
            </PlayArt>
          </div>
        </div>
      </section>

      <section aria-labelledby="education" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="education" title={jp.educationTitle} />
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {journey.education.map((e, i) => (
            <li key={e.title} className="reveal card h-full" style={{ "--i": i } as React.CSSProperties}>
              <p className="t-label tnum">{e.years}</p>
              <p className="mt-2 text-text">{e.title}</p>
              <p className="mt-1 t-small text-muted">{e.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <UpNext from="/journey" />
    </main>
  );
}
