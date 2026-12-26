"use client";

import {
  CheckCheck,
  ChevronDown,
  ClipboardCheck,
  Crown,
  HeartHandshake,
  MessageCircleHeart,
  MessagesSquare,
  Mountain,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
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
  Quote,
  Rocket,
  Star,
  Trophy,
  TrendingUp,
  UserSearch,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { praisePage as pp, recognition, recommendations } from "@/content";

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
  quote: Quote,
  // recommendation themes
  shield: ShieldCheck,
  crown: Crown,
  sparkles: Sparkles,
  clipboard: ClipboardCheck,
  heart: HeartHandshake,
  target: Target,
  messages: MessagesSquare,
  mountain: Mountain,
  checks: CheckCheck,
  smile: Smile,
  send: Send,
  care: MessageCircleHeart,
} as const;

/** Each icon has its own colour, so an award, a certificate or a quote can be told apart at a glance. */
export const TONES: Record<string, string> = {
  flame: "#f0642e",
  zap: "#e0a100",
  rocket: "#8b5cf6",
  trending: "#16a34a",
  battery: "#0d9f9a",
  handshake: "#2f6fec",
  bulb: "#d99a00",
  star: "#e8a317",
  run: "#e0457b",
  medal: "#c8691c",
  trophy: "#df8a12",
  cap: "#6366f1",
  book: "#0d9488",
  quote: "#ff6a55",
};

/** Recommendation themes: the icon and colour for each tag. The tag's words are in src/content.ts. */
export const THEMES: Record<string, { icon: string; c: string }> = {
  trust: { icon: "shield", c: "#2f6fec" },
  leadership: { icon: "crown", c: "#8b5cf6" },
  beyond: { icon: "sparkles", c: "#db2777" },
  prep: { icon: "clipboard", c: "#0891b2" },
  empathy: { icon: "heart", c: "#e11d48" },
  fit: { icon: "target", c: "#16a34a" },
  communication: { icon: "messages", c: "#0284c7" },
  grit: { icon: "mountain", c: "#ea580c" },
  followThrough: { icon: "checks", c: "#ca8a04" },
  humble: { icon: "smile", c: "#d97706" },
  easy: { icon: "send", c: "#6366f1" },
  care: { icon: "care", c: "#0d9488" },
};

/** A tinted icon tile. The colour comes from `color`, else from the icon's own tone. */
export function IconTile({ name, color, size = "md", className = "" }: { name: string; color?: string; i?: number; size?: "sm" | "md" | "lg"; className?: string }) {
  const Icon = ICONS[name as keyof typeof ICONS] ?? Medal;
  const box = "h-9 w-9"; // one 36px tile everywhere
  const c = color ?? TONES[name];
  return (
    <span className={`praise-icon ${box} ${className}`} style={c ? ({ "--c": c } as React.CSSProperties) : undefined} aria-hidden="true">
      <Icon className="h-4 w-4" strokeWidth={1.75} />
    </span>
  );
}

type Award = (typeof recognition.awards)[number];
const isSchool = (a: Award) => pp.schoolOrgs.includes(a.org);
const isFeatured = (a: Award) => "featured" in a && a.featured;

/** "Show all" under a short list. */
function ShowAll({ n, what, onClick }: { n: number; what: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="row-link show-all">
      {pp.showRest.replace("{n}", String(n))}
      <span className="sr-only"> {what}</span>
      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}

/** Awards two to a row. The Fireflies.ai five show only their date; the heading already says where they are from. */
function AwardRows({ list, brief = false }: { list: Award[]; brief?: boolean }) {
  return (
    <ul className="rows rows-2">
      {list.map((a) => (
        <li key={a.title + a.date} className="row row-top">
          <IconTile name={a.icon} />
          <span className="min-w-0 flex-1">
            <span className="row-title">{a.title}</span>
            <span className="row-sub tnum">{brief ? a.date : `${a.org} · ${a.date}`}</span>
            {!brief && <span className="mt-1 block text-[14px] text-muted">{a.text}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The five Fireflies.ai awards; earlier wins at work, school and college open on request. */
export function Awards() {
  const [all, setAll] = useState(false);
  const featured = recognition.awards.filter(isFeatured);
  const rest = recognition.awards.filter((a) => !isFeatured(a));
  return (
    <>
      <AwardRows list={featured} brief />
      {all ? (
        <>
          <h3 id="more-wins" className="sub-title">
            {pp.awardsWorkTitle}
          </h3>
          <AwardRows list={rest.filter((a) => !isSchool(a))} />
          <h3 className="sub-title">{pp.awardsSchoolTitle}</h3>
          <AwardRows list={rest.filter(isSchool)} />
        </>
      ) : (
        <ShowAll n={recognition.awards.length} what={pp.awardsTitle} onClick={() => setAll(true)} />
      )}
    </>
  );
}

/** Certifications in two columns: four at first, then all eight and the publication. */
export function Certifications() {
  const [all, setAll] = useState(false);
  const list = recognition.certifications;
  return (
    <>
      <ul className="rows rows-2">
        {(all ? list : list.slice(0, 4)).map((c) => (
          <li key={c.title} className="row">
            <IconTile name={c.icon} />
            <span className="min-w-0 flex-1">
              <span className="row-title">{c.title}</span>
              <span className="row-sub">
                <span className="sr-only">{pp.verified} </span>
                {c.issuer} · <span className="tnum">{c.date}</span>
              </span>
            </span>
          </li>
        ))}
      </ul>
      {all ? (
        <>
          <h3 className="sub-title">{pp.publicationLabel}</h3>
          <ul className="rows">
            <li className="row">
              <IconTile name="book" />
              <span className="min-w-0 flex-1">
                <span className="row-title">{recognition.publication.title}</span>
                <span className="row-sub">{recognition.publication.text}</span>
              </span>
            </li>
          </ul>
        </>
      ) : (
        <ShowAll n={list.length} what={pp.certsTitle} onClick={() => setAll(true)} />
      )}
    </>
  );
}
