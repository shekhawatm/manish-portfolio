import type { Metadata } from "next";
import { Changelog, Experience } from "@/components/pages/JourneyParts";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { engine, journey, journeyPage as jp } from "@/content";

export const metadata: Metadata = { title: jp.crumb, description: jp.lead, alternates: { canonical: "/journey" } };

export default function JourneyPage() {
  return (
    <main id="main" tabIndex={-1} data-mood="blue" className="outline-none">
      <PageHeader crumb={jp.crumb} title={jp.title} lead={jp.lead} />

      <section aria-labelledby="companies" className="container-x pb-12 md:pb-16">
        <BlockTitle id="companies" title={jp.companiesTitle} lead={jp.companiesLead} />
        <div className="mt-6">
          <Experience />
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
        <ul className="reveal mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {jp.offsites.map((o) => (
            <li key={o.place} className="card p-5!">
              <p className="t-label tnum">{o.year}</p>
              <p className="mt-2 text-[16px] font-medium tracking-[-0.01em] text-text">{o.place}</p>
              <p className="t-small text-muted">{o.country}</p>
              <p className="mt-3 border-t border-hairline pt-3 t-small text-muted">{o.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="teams" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="teams" title={jp.teamsTitle} lead={jp.teamsLead} />
        <ul className="reveal mt-6 flex flex-wrap gap-2">
          {jp.teams.map((t) => (
            <li key={t} className="rounded-full border border-hairline bg-surface px-3.5 py-1.5 text-[15px] text-text">
              {t}
            </li>
          ))}
        </ul>
        <h3 className="reveal t-label mt-10">{jp.countriesTitle}</h3>
        <p className="reveal measure mt-2 t-small leading-[1.8] text-muted">{engine.countries.join(" · ")}</p>
      </section>

      <section aria-labelledby="education" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="education" title={jp.educationTitle} />
        <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-6">
          {journey.education.map((e, i) => (
            <li key={e.title} className="reveal card h-full" style={{ "--i": i } as React.CSSProperties}>
              <p className="t-label tnum">{e.years}</p>
              <p className="mt-2 text-[16px] font-medium tracking-[-0.01em] text-text">{e.title}</p>
              <p className="mt-1 t-small text-muted">{e.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <UpNext from="/journey" />
    </main>
  );
}
