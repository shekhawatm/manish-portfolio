import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { kindWords as k } from "@/content";
import { SectionHeader } from "../ui/SectionHeader";

export function KindWords() {
  return (
    <section id="kind-words" data-mood="plum" aria-labelledby="kind-words-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="kind-words" label={k.label} title={k.title} lead={k.lead} />
        {/* phones: swipe sideways through the quotes; md up: three columns */}
        <ul
          tabIndex={0}
          aria-label={k.label}
          className="reveal -mx-4 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
        >
          {k.items.map((q) => (
            <li key={q.name} className="card flex h-auto w-[84%] shrink-0 snap-start flex-col md:h-full md:w-auto">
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
