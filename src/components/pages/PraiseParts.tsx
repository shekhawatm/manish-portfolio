import { BookOpen, Medal } from "lucide-react";
import { praisePage as pp, recognition } from "@/content";
import { AppIcon } from "../ui/AppIcon";
import { CompanyLogo } from "../ui/CompanyLogo";

type Award = (typeof recognition.awards)[number];
const isSchool = (a: Award) => pp.schoolOrgs.includes(a.org);
const isQuote = (t: string) => t.startsWith("“");

/** Awards: the Fireflies.ai shelf as lit feature cards, then earlier wins as compact rows. */
export function Awards() {
  const featured = recognition.awards.filter((a) => "featured" in a && a.featured);
  const rest = recognition.awards.filter((a) => !("featured" in a && a.featured));
  const work = rest.filter((a) => !isSchool(a));
  const school = rest.filter(isSchool);

  return (
    <>
      <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((a, i) => (
          <li
            key={a.title + a.date}
            className={`reveal card award-card lift flex flex-col ${i === 0 ? "md:col-span-2 lg:row-span-2 lg:justify-between" : ""}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="flex items-start justify-between gap-3">
              <AppIcon name="praise" className={i === 0 ? "h-12 w-12" : "h-9 w-9"} />
              <span className="chip tnum">{a.date}</span>
            </div>
            <div className={i === 0 ? "mt-10" : "mt-5"}>
              <p className="t-label">{a.org}</p>
              <h3 className={`mt-1 font-semibold tracking-[-0.02em] text-text ${i === 0 ? "text-[28px] leading-tight md:text-[36px]" : "text-[18px]"}`}>{a.title}</h3>
              <p className={`mt-2 ${isQuote(a.text) ? "text-text" : "text-muted"} ${i === 0 ? "measure text-[16px]" : "t-small"}`}>{a.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {[
          { title: pp.awardsWorkTitle, list: work },
          { title: pp.awardsSchoolTitle, list: school },
        ].map((g) => (
          <div key={g.title}>
            <h3 className="t-label">{g.title}</h3>
            <ul className="mt-3 divide-y divide-hairline rounded-2xl border border-hairline bg-surface/60">
              {g.list.map((a) => (
                <li key={a.title} className="reveal flex items-start gap-3 p-4">
                  <span className="icon-chip shrink-0">
                    <Medal className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-text">{a.title}</p>
                      <span className="shrink-0 t-label tnum">{a.date}</span>
                    </div>
                    <p className="t-small text-muted">{a.org}</p>
                    <p className="mt-1 t-small text-muted">{a.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/** Certifications as tiles: the issuer's mark, the course and the year. Then the publication. */
export function Certifications() {
  return (
    <>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {recognition.certifications.map((c, i) => (
          <li key={c.title} className="reveal card lift flex flex-col p-4!" style={{ "--i": i % 4 } as React.CSSProperties}>
            <div className="flex items-start justify-between gap-3">
              <CompanyLogo name={c.issuer} mark={c.mark} tint={c.color} className="h-10 w-10 text-[15px]" />
              <span className="chip tnum">{c.date}</span>
            </div>
            <p className="mt-4 text-[15px] font-medium leading-snug text-text">{c.title}</p>
            <p className="mt-1 t-small text-muted">{c.issuer}</p>
          </li>
        ))}
      </ul>
      <div className="reveal card mt-3 flex items-center gap-4 p-4!">
        <span className="icon-chip shrink-0">
          <BookOpen className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="t-label">{pp.publicationLabel}</p>
          <p className="text-text">{recognition.publication.title}</p>
          <p className="t-small text-muted">{recognition.publication.text}</p>
        </div>
      </div>
    </>
  );
}
