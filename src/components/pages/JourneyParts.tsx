"use client";

import { Box, BriefcaseBusiness, ChevronDown, Code2, Handshake, HeartHandshake, LifeBuoy, Megaphone, Palette, Rocket, Scale, Settings2, ShieldCheck, Smartphone, Trophy, UserPlus, Users, Wallet, Workflow, Wrench, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { journeyPage as jp, type JourneyKind } from "@/content";
import { ToneTile } from "../ui/ToneTile";

/** One icon per kind of changelog entry. */
const KIND_ICONS: Partial<Record<JourneyKind, LucideIcon>> = { win: Trophy, tool: Wrench, hire: UserPlus, ops: Settings2 };
// roles are told under "Where I've worked" and off-sites have their own section, so the changelog keeps the rest
const changelog = jp.entries.filter((e) => e.kind !== "event" && e.kind !== "role");

/** Firsts and launches, newest first: icon, title, one line and the year. */
export function Changelog() {
  return (
    <ol className="rows">
      {changelog.map((e) => (
        <li key={e.title} className="row row-top">
          <ToneTile icon={KIND_ICONS[e.kind] ?? Wrench} c="" />
          <span className="min-w-0 flex-1">
            <span className="row-title">{e.title}</span>
            <span className="row-sub">{e.text}</span>
          </span>
          <span className="row-meta tnum">{e.year}</span>
        </li>
      ))}
    </ol>
  );
}

/** Each team built from scratch, with its own icon. Unknown names fall back to a neutral people icon. */
const TEAM_ICONS: Record<string, LucideIcon> = {
  Engineering: Code2,
  "Partnerships & GTM": Handshake,
  Finance: Wallet,
  "Customer Success": HeartHandshake,
  "Customer Onboarding": Rocket,
  Product: Box,
  Design: Palette,
  Marketing: Megaphone,
  Support: LifeBuoy,
  "Business Ops": BriefcaseBusiness,
  "People & TA": Users,
  Legal: Scale,
  Security: ShieldCheck,
  Automation: Workflow,
  Mobile: Smartphone,
};
/** How many teams show at first. */
const FIRST = 6;

/** The teams built from scratch, two to a row: six at first, all on request. */
export function TeamList() {
  const [all, setAll] = useState(false);
  return (
    <>
      <ul className="rows rows-2">
        {(all ? jp.teams : jp.teams.slice(0, FIRST)).map((t) => (
          <li key={t} className="row">
            <ToneTile icon={TEAM_ICONS[t] ?? Users} c="" />
            <span className="row-title">{t}</span>
          </li>
        ))}
      </ul>
      {!all && (
        <button type="button" onClick={() => setAll(true)} className="row-link show-all">
          {jp.showTeams.replace("{n}", String(jp.teams.length))}
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
