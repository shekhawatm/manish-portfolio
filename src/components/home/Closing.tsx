import { ArrowUpRight, Mail } from "lucide-react";
import { closing, ui } from "@/content";
import { mailto } from "@/lib/site";
import { CopyEmail } from "../ui/CopyEmail";
import { DeskArt } from "../ui/Illustrations";

export function Closing() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section relative overflow-hidden border-t border-hairline">
      <div className="ember-glow" aria-hidden="true" />
      <div className="container-x relative text-center">
        <div className="reveal mx-auto max-w-[320px]">
          <DeskArt label={closing.illustrationLabel} />
        </div>
        <h2 id="contact-title" className="reveal t-h2 mt-12">
          {closing.title}
        </h2>
        <p className="reveal measure mx-auto mt-4 text-muted">{closing.text}</p>
        <div className="reveal mt-8 flex items-center justify-center gap-2">
          <a
            href={mailto}
            className="inline-flex h-12 min-w-0 items-center gap-2 rounded-xl bg-ember px-6 font-semibold text-on-ember transition-[filter] duration-200 hover:brightness-110"
          >
            <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate">{closing.email}</span>
          </a>
          <CopyEmail />
        </div>
        <ul className="reveal mt-6 flex items-center justify-center gap-2">
          {closing.links.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-1 rounded-lg px-3 text-muted transition-colors duration-200 hover:text-text"
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">{ui.newTab}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
