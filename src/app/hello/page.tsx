import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { BigEmail } from "@/components/pages/HelloParts";
import { BlockTitle, PageHeader, UpNext } from "@/components/ui/PageParts";
import { closing, helloPage as hp, life, ui } from "@/content";

export const metadata: Metadata = { title: hp.crumb, description: hp.lead, alternates: { canonical: "/hello" } };

export default function HelloPage() {
  return (
    <main id="main" tabIndex={-1} data-mood="violet" className="outline-none">
      <PageHeader crumb={hp.crumb} title={hp.title} lead={hp.lead} />

      <section aria-label={hp.crumb} className="container-x pb-12 md:pb-16">
        <div className="reveal max-w-[720px]">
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
                className="btn-ghost h-11 px-4"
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
        <ul className="reveal mt-6 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
          {life.items.map((i) => (
            <li key={i.label} className="text-text">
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
