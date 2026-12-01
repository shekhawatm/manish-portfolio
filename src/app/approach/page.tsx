import type { Metadata } from "next";
import { PlayArt, RocketArt } from "@/components/ui/Illustrations";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { approachPage as ap, builtPage } from "@/content";

export const metadata: Metadata = { title: ap.crumb, description: ap.lead, alternates: { canonical: "/approach" } };

export default function ApproachPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader
        crumb={ap.crumb}
        title={ap.title}
        lead={ap.lead}
        art={
          <PlayArt label={builtPage.rocketLabel}>
            <RocketArt label={builtPage.rocketLabel} />
          </PlayArt>
        }
      />

      <section aria-label={ap.title} className="container-x pb-12 md:pb-16">
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {ap.rules.map((r, i) => (
            <li key={r.title} className={`reveal card lift spotlight flex h-full flex-col ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "md:col-span-2 lg:col-span-3" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <span className="font-mono text-[44px] leading-none tracking-[-0.04em] text-ember tnum" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="t-card mt-8">{r.title}</h2>
              <p className="mt-2 t-small text-muted">{r.text}</p>
            </li>
          ))}
        </ol>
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
