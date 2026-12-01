import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BigEmail } from "@/components/pages/HelloParts";
import { FredPose } from "@/components/ui/FredPose";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { closing, fred, helloPage as hp, life, ui } from "@/content";

export const metadata: Metadata = { title: hp.crumb, description: hp.lead, alternates: { canonical: "/hello" } };

export default function HelloPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={hp.crumb} title={hp.title} lead={hp.lead} art={<FredPose pose="phone" emoji={fred.badges.hello} priority className="w-[130px] md:w-[150px]" />} />

      <section aria-label={hp.crumb} className="container-x pb-12 md:pb-16">
        <div className="reveal">
          <BigEmail />
        </div>
        <h2 className="reveal t-label mt-8">{hp.elsewhere}</h2>
        <ul className="reveal mt-3 flex flex-wrap gap-2">
          {closing.links.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1 rounded-lg border border-hairline bg-surface px-4 text-text transition-colors duration-200 hover:border-ember"
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">{ui.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="off" className="container-x border-t border-hairline py-12 md:py-16">
        <BlockTitle id="off" title={hp.offTitle} lead={life.lead} />
        <ul className="reveal mt-6 flex flex-wrap gap-2">
          {life.items.map((i) => (
            <li key={i.label} className="rounded-lg border border-hairline bg-surface px-3 py-2 t-small text-text">
              {i.label}
            </li>
          ))}
        </ul>
        <p className="reveal mt-4 t-small text-muted">{life.languages}</p>
      </section>

      <UpNext from="/hello" />
    </main>
  );
}
