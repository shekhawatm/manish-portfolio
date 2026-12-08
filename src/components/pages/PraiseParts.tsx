import {
  BadgeCheck,
  BarChart3,
  BatteryCharging,
  BookOpen,
  Code2,
  Compass,
  Flame,
  Footprints,
  GraduationCap,
  Handshake,
  Lightbulb,
  Medal,
  Megaphone,
  Rocket,
  Star,
  Trophy,
  TrendingUp,
  UserSearch,
  Users,
  Zap,
} from "lucide-react";
import { praisePage as pp, recognition } from "@/content";

/** One icon per award and certification, named in src/content.ts. */
const ICONS = {
  flame: Flame,
  zap: Zap,
  rocket: Rocket,
  trending: TrendingUp,
  battery: BatteryCharging,
  handshake: Handshake,
  bulb: Lightbulb,
  star: Star,
  run: Footprints,
  medal: Medal,
  trophy: Trophy,
  cap: GraduationCap,
  users: Users,
  megaphone: Megaphone,
  chart: BarChart3,
  code: Code2,
  badge: BadgeCheck,
  search: UserSearch,
  compass: Compass,
  book: BookOpen,
} as const;

/** The icon tile's colour cycles through five calm tints. */
const TINTS = ["#e0901a", "#3b7bff", "#d6428a", "#1fae6a", "#7a5cff"];

function IconTile({ name, i, size = "md" }: { name: string; i: number; size?: "md" | "lg" }) {
  const Icon = ICONS[name as keyof typeof ICONS] ?? Medal;
  return (
    <span className={`praise-icon ${size === "lg" ? "h-11 w-11" : "h-9 w-9"}`} style={{ "--c": TINTS[i % TINTS.length] } as React.CSSProperties} aria-hidden="true">
      <Icon className={size === "lg" ? "h-5 w-5" : "h-4 w-4"} strokeWidth={1.75} />
    </span>
  );
}

type Award = (typeof recognition.awards)[number];
const isSchool = (a: Award) => pp.schoolOrgs.includes(a.org);
const isFeatured = (a: Award) => "featured" in a && a.featured;
const isQuote = (t: string) => t.startsWith("“");

/** Awards: five even cards for the Fireflies.ai shelf plus a summary tile, then earlier wins in two panels. */
export function Awards() {
  const featured = recognition.awards.filter(isFeatured);
  const rest = recognition.awards.filter((a) => !isFeatured(a));
  const work = rest.filter((a) => !isSchool(a));
  const school = rest.filter(isSchool);

  return (
    <>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((a, i) => (
          <li key={a.title + a.date} className="reveal card award-card lift flex flex-col" style={{ "--i": i } as React.CSSProperties}>
            <div className="flex items-start justify-between gap-3">
              <IconTile name={a.icon} i={i} size="lg" />
              <span className="chip tnum">{a.date}</span>
            </div>
            <p className="t-label mt-5">{a.org}</p>
            <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.015em] text-text">{a.title}</h3>
            <p className={`mt-2 t-small ${isQuote(a.text) ? "text-text" : "text-muted"}`}>{a.text}</p>
          </li>
        ))}
        <li className="reveal card award-stat flex flex-col justify-between" style={{ "--i": featured.length } as React.CSSProperties}>
          <p className="t-label">{pp.awardsTitle}</p>
          <div className="mt-6">
            <p className="text-[56px] font-semibold leading-none tracking-[-0.04em] text-text">{pp.shelfStat}</p>
            <p className="mt-2 text-text">{pp.shelfStatLabel}</p>
            <p className="mt-1 t-small text-muted">{pp.shelfStatText}</p>
          </div>
        </li>
      </ul>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {[
          { title: pp.awardsWorkTitle, list: work },
          { title: pp.awardsSchoolTitle, list: school },
        ].map((g, gi) => (
          <div key={g.title}>
            <h3 className="t-label">{g.title}</h3>
            <ul className="mt-3 divide-y divide-hairline rounded-2xl border border-hairline bg-surface/60">
              {g.list.map((a, i) => (
                <li key={a.title} className="reveal flex items-start gap-3 p-4">
                  <IconTile name={a.icon} i={i + gi * 2 + 1} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-medium text-text">{a.title}</p>
                      <span className="chip shrink-0 tnum">{a.date}</span>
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

/** Certifications as tiles: a topic icon, the course, the issuer and the year. Then the publication. */
export function Certifications() {
  return (
    <>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {recognition.certifications.map((c, i) => (
          <li key={c.title} className="reveal card lift flex flex-col p-4!" style={{ "--i": i % 4 } as React.CSSProperties}>
            <div className="flex items-start justify-between gap-3">
              <IconTile name={c.icon} i={i} />
              <span className="chip tnum">{c.date}</span>
            </div>
            <p className="mt-4 text-[15px] font-medium leading-snug text-text">{c.title}</p>
            <p className="mt-auto pt-1 t-small text-muted">{c.issuer}</p>
          </li>
        ))}
      </ul>
      <div className="reveal card mt-3 flex items-center gap-4 p-4!">
        <IconTile name="book" i={4} />
        <div className="min-w-0">
          <p className="t-label">{pp.publicationLabel}</p>
          <p className="text-text">{recognition.publication.title}</p>
          <p className="t-small text-muted">{recognition.publication.text}</p>
        </div>
      </div>
    </>
  );
}
