import { ArrowRight, FileText, Search, Wallet } from "lucide-react";
import Link from "next/link";
import { builtPreview as b, ui } from "@/content";
import { Fred } from "../ui/Fred";
import { CandidateBoard } from "../ui/Panels";
import { SectionHeader } from "../ui/SectionHeader";

const icons = { search: Search, wallet: Wallet, file: FileText } as const;

export function BuiltPreview() {
  return (
    <section id="built-preview" aria-labelledby="built-preview-title" className="section border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="built-preview" label={b.label} title={b.title} lead={b.lead} aside={<p className="reveal t-label whitespace-nowrap">{ui.illustrative}</p>} />
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="reveal relative mt-14 lg:col-span-8 lg:mt-0 lg:h-full">
            {/* Fred, the Sourcing Hub mascot, perches on the board */}
            <Fred mood="happy" prop="magnifier" className="absolute -top-[62px] right-6 z-10 h-[72px] w-[66px]" />
            <CandidateBoard />
          </div>
          <ul className="grid gap-6 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {b.tools.map((t, i) => {
              const Icon = icons[t.icon as keyof typeof icons];
              return (
                <li key={t.title} className="reveal card lift spotlight group flex h-full flex-col" style={{ "--i": i + 1 } as React.CSSProperties}>
                  <span className="icon-chip">
                    <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="t-card mt-4">{t.title}</h3>
                  <p className="mt-2 t-small text-muted">{t.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <Link href={b.link.href} className="group mt-8 inline-flex min-h-11 items-center gap-2 text-ember">
          {b.link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
