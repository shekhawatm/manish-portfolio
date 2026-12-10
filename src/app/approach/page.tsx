import type { Metadata } from "next";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { approachPage as ap } from "@/content";

export const metadata: Metadata = { title: ap.crumb, description: ap.lead, alternates: { canonical: "/approach" } };

export default function ApproachPage() {
  return (
    <main id="main" tabIndex={-1} data-mood="plum" className="outline-none">
      <PageHeader
        crumb={ap.crumb}
        title={ap.title}
        lead={ap.lead}
      />

      <section aria-label={ap.title} className="container-x pb-12 md:pb-16">
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {ap.rules.map((r, i) => (
            <li key={r.title} className={`reveal card flex h-full flex-col ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "md:col-span-2 lg:col-span-3" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <span className="tnum font-mono text-[13px] font-medium text-ember" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-3 text-[18px] font-semibold leading-snug tracking-[-0.015em] text-text">{r.title}</h2>
              <p className="mt-2 t-small text-muted">{r.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="bots" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="bots" title={ap.botsTitle} lead={ap.botsLead} />
        <dl className="reveal mt-6 grid gap-x-12 md:grid-cols-2">
          {ap.bots.map((b) => (
            <div key={b.title} className="flex flex-col gap-1 border-b border-hairline py-4 sm:flex-row sm:gap-6">
              <dt className="text-text sm:w-56 sm:shrink-0">{b.title}</dt>
              <dd className="t-small text-muted sm:pt-0.5">{b.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="how" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="how" title={ap.howTitle} lead={ap.howLead} />
        <dl className="reveal mt-6 grid gap-x-12 md:grid-cols-2">
          {ap.how.map((h) => (
            <div key={h.title} className="flex flex-col gap-1 border-b border-hairline py-4 sm:flex-row sm:gap-6">
              <dt className="text-text sm:w-56 sm:shrink-0">{h.title}</dt>
              <dd className="t-small text-muted sm:pt-0.5">{h.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <UpNext from="/approach" />
    </main>
  );
}
