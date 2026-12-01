import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { kindWords as k } from "@/content";
import { SectionHeader } from "../ui/SectionHeader";

export function KindWords() {
  return (
    <section id="kind-words" data-mood="plum" aria-labelledby="kind-words-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="kind-words" label={k.label} title={k.title} lead={k.lead} />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {k.items.map((q, i) => (
            <li key={q.name} className="reveal card flex h-full flex-col" style={{ "--i": i } as React.CSSProperties}>
              <figure className="flex h-full flex-col">
                <blockquote className="text-text">“{q.text}”</blockquote>
                <figcaption className="mt-auto pt-6">
                  <span className="block t-small text-text">{q.name}</span>
                  <span className="block t-small text-muted">{q.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <Link href={k.link.href} className="group mt-8 inline-flex min-h-11 items-center gap-2 text-ember">
          {k.link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
