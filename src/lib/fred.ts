/**
 * Fred: the Sourcing Hub's mascot, ported from fred-mascot.js (same drawing, same moods).
 * Returns SVG markup built only from the constants below, never from user input.
 */
export const FRED_MOODS = ["happy", "excited", "worried", "sad", "sleepy", "thinking", "love", "surprised", "wink", "laughing", "cool"] as const;
export type FredMood = (typeof FRED_MOODS)[number];

const C = "#8f6cf0"; // body
const D = "#7452de"; // limbs and shading
const V = "#211d2c"; // visor
const W = "#ffffff";

const heart = (x: number, y: number, s = 1, fill = "#ff6b8a", cls = "") =>
  `<path class="${cls}" d="M${x} ${y}c0-${3 * s} ${4 * s}-${4 * s} ${5 * s}-${1 * s} ${1 * s}-${3 * s} ${5 * s}-${2 * s} ${5 * s} ${1 * s} 0 ${3 * s}-${5 * s} ${6 * s}-${5 * s} ${6 * s}s-${5 * s}-${3 * s}-${5 * s}-${6 * s}z" fill="${fill}" stroke="none"/>`;

const FACES: Record<FredMood, string> = {
  happy: `<path d="M40 61q6-8 12 0"/><path d="M68 61q6-8 12 0"/><path d="M54 66q6 6 12 0"/>`,
  excited: `<path d="M39 62q7-10 14 0"/><path d="M67 62q7-10 14 0"/><path d="M53 65q7 9 14 0z" fill="${W}"/>`,
  worried: `<path d="M40 55l9 3"/><path d="M80 55l-9 3"/><circle cx="46" cy="63" r="2.6" fill="${W}" stroke="none"/><circle cx="74" cy="63" r="2.6" fill="${W}" stroke="none"/><path d="M53 69q3.5-3 7 0t7 0"/>`,
  sad: `<path d="M40 59q6 6 12 0"/><path d="M68 59q6 6 12 0"/><path d="M54 70q6-6 12 0"/>`,
  sleepy: `<path d="M40 61h12"/><path d="M68 61h12"/><circle cx="60" cy="68" r="2.4" fill="${W}" stroke="none"/>`,
  thinking: `<path d="M40 61q6-8 12 0"/><circle cx="74" cy="60" r="3" fill="${W}" stroke="none"/><path d="M55 68h10"/>`,
  love: heart(41, 58, 1.1) + heart(69, 58, 1.1) + `<path d="M54 67q6 6 12 0"/>`,
  surprised: `<circle cx="46" cy="59" r="4.2"/><circle cx="74" cy="59" r="4.2"/><ellipse cx="60" cy="69" rx="3.4" ry="4.4" fill="${W}" stroke="none"/>`,
  wink: `<path d="M40 61q6-8 12 0"/><path d="M68 60h12"/><path d="M54 66q6 6 12 0"/>`,
  laughing: `<path d="M41 57l7 4-7 4"/><path d="M79 57l-7 4 7 4"/><path d="M52 65q8 11 16 0z" fill="${W}"/>`,
  cool: `<path d="M54 68q7 3 12-2"/>`,
};

const PROPS: Record<string, string> = {
  headset: `<path d="M23 60q0-38 37-38t37 38" fill="none" stroke="${V}" stroke-width="4"/><rect x="17" y="51" width="11" height="17" rx="4" fill="${V}"/><rect x="92" y="51" width="11" height="17" rx="4" fill="${V}"/><path d="M23 68q3 15 19 15" fill="none" stroke="${V}" stroke-width="3"/><circle cx="43" cy="83" r="3.2" fill="${V}"/>`,
  magnifier: `<circle cx="101" cy="86" r="9" fill="rgba(255,255,255,.35)" stroke="${V}" stroke-width="4"/><path d="M107 93l9 10" stroke="${V}" stroke-width="5" stroke-linecap="round"/>`,
  clipboard: `<g transform="rotate(8 101 92)"><rect x="90" y="79" width="22" height="27" rx="3" fill="${W}" stroke="${V}" stroke-width="2.5"/><rect x="95" y="75" width="12" height="7" rx="2" fill="${V}"/><path d="M94 88h14M94 94h14M94 100h9" stroke="${V}" stroke-width="2" stroke-linecap="round"/></g>`,
  sparkles: `<path class="f-spark" d="M101 24l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#f5c542"/><path class="f-spark" style="animation-delay:.6s" d="M18 36l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z" fill="#f5c542"/>`,
  confetti: `<rect class="f-spark" x="12" y="20" width="5" height="9" rx="1.5" fill="#ffb36b" transform="rotate(-20 14 24)"/><rect class="f-spark" style="animation-delay:.4s" x="104" y="34" width="5" height="9" rx="1.5" fill="#7b8cff" transform="rotate(25 106 38)"/><circle class="f-spark" style="animation-delay:.8s" cx="22" cy="50" r="3" fill="#3ecf8e"/><circle class="f-spark" style="animation-delay:1.1s" cx="106" cy="16" r="3" fill="#f2555a"/>`,
  zzz: `<text class="f-z" x="92" y="30" font-size="14" font-weight="700" fill="${D}" font-family="system-ui">z</text><text class="f-z" style="animation-delay:.8s" x="102" y="18" font-size="10" font-weight="700" fill="${D}" font-family="system-ui">z</text>`,
  hearts: heart(98, 28, 1.3, "#ff6b8a", "f-float") + heart(14, 40, 0.9, "#ff8fa3", "f-float f-d2"),
  shades: `<rect x="33" y="52" width="22" height="13" rx="5" fill="#0b0b10"/><rect x="65" y="52" width="22" height="13" rx="5" fill="#0b0b10"/><path d="M55 56h10" stroke="#0b0b10" stroke-width="3"/><path d="M37 55l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M69 55l5 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`,
};

/** The prop each mood wears, so every mood reads at a glance. */
export const FRED_PROP: Partial<Record<FredMood, string>> = {
  excited: "sparkles",
  sleepy: "zzz",
  thinking: "magnifier",
  love: "hearts",
  laughing: "confetti",
  cool: "shades",
  surprised: "sparkles",
};

export function fredSvg(mood: FredMood = "happy", prop = FRED_PROP[mood] ?? ""): string {
  const props = prop.split(/\s+/).filter(Boolean);
  const blush = ["happy", "excited", "love", "laughing", "wink"].includes(mood)
    ? `<circle cx="36" cy="70" r="4.5" fill="#ff8fa3" opacity=".4"/><circle cx="84" cy="70" r="4.5" fill="#ff8fa3" opacity=".4"/>`
    : "";
  const ant = `<g class="f-ant"><path d="M45 33L37 14" stroke="${D}" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="11" r="7.5" fill="${C}"/><path d="M75 33L83 14" stroke="${D}" stroke-width="4" stroke-linecap="round"/><circle cx="84" cy="11" r="7.5" fill="${C}"/></g>`;
  const front = props.filter((p) => p !== "headset").map((p) => PROPS[p] ?? "").join("");
  return `<svg class="fred fred-${mood}" viewBox="0 0 120 130" width="100%" height="100%" aria-hidden="true" style="overflow:visible">${ant}<g class="f-body"><rect x="44" y="104" width="12" height="20" rx="6" fill="${D}"/><rect x="64" y="104" width="12" height="20" rx="6" fill="${D}"/><ellipse class="f-arm-l" cx="25" cy="90" rx="9" ry="16" fill="${D}" transform="rotate(22 25 90)"/><ellipse class="f-arm-r" cx="95" cy="90" rx="9" ry="16" fill="${D}" transform="rotate(-22 95 90)"/><ellipse cx="60" cy="92" rx="28" ry="24" fill="${C}"/><ellipse cx="60" cy="58" rx="37" ry="31" fill="${C}"/><ellipse cx="45" cy="38" rx="13" ry="5" fill="#fff" opacity=".35" transform="rotate(-18 45 38)"/><rect x="29" y="45" width="62" height="30" rx="15" fill="${V}"/><g class="f-face" fill="none" stroke="${W}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${FACES[mood]}</g>${blush}${props.includes("headset") ? PROPS.headset : ""}${front}</g></svg>`;
}
