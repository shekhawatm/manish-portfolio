/**
 * Glossy app icons for the site's pages, in each page's colour: a gradient tile with a lit
 * top edge and a two-tone glyph (solid shape plus a softer layer). Decorative.
 */
const ICONS = {
  journey: {
    colour: "#3b7bff",
    glyph: (
      <>
        <path d="M5 19.5c5 0 3-6.5 8-6.5 3 0 3.6-1.6 4-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".55" />
        <circle cx="5" cy="19.5" r="2.3" />
        <rect x="16.1" y="2.5" width="1.9" height="10" rx=".95" />
        <path d="M18 3h4.2a.5.5 0 0 1 .4.8L21.2 6l1.4 2.2a.5.5 0 0 1-.4.8H18V3Z" />
      </>
    ),
  },
  built: {
    colour: "#1fae6a",
    glyph: (
      <>
        <path d="M12 3 20 7.4 12 11.8 4 7.4 12 3Z" />
        <path d="M4 8.9l7.2 4v8.3L4 17.2V8.9Z" opacity=".55" />
        <path d="M20 8.9v8.3l-7.2 4v-8.3l7.2-4Z" opacity=".8" />
      </>
    ),
  },
  approach: {
    colour: "#d6428a",
    glyph: (
      <>
        <circle cx="11" cy="13" r="8" opacity=".35" />
        <circle cx="11" cy="13" r="5" opacity=".6" />
        <circle cx="11" cy="13" r="2.2" />
        <path d="M11 13 19.5 4.5M16.4 4.2l3.3.3.3 3.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  praise: {
    colour: "#f0a020",
    glyph: (
      <>
        <path d="M5 5h2v3.2a5 5 0 0 1-2.9-4.5V5H5Zm14 0h-2v3.2a5 5 0 0 0 2.9-4.5V5H19Z" opacity=".55" />
        <path d="M7 3.5h10v5.8a5 5 0 0 1-10 0V3.5Z" />
        <path d="M10.6 14.6h2.8l.5 3.4h-3.8l.5-3.4Z" opacity=".75" />
        <rect x="7.5" y="18" width="9" height="2.6" rx="1.1" />
      </>
    ),
  },
  mail: {
    colour: "#7a5cff",
    glyph: (
      <>
        <rect x="3" y="5.5" width="18" height="13" rx="2.6" opacity=".55" />
        <path d="M3.6 7.2 12 13l8.4-5.8A2.6 2.6 0 0 0 18.4 5.5H5.6a2.6 2.6 0 0 0-2 1.7Z" />
      </>
    ),
  },
  hello: {
    colour: "#7a5cff",
    glyph: (
      <>
        <path d="M5 4.5h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5.5L7 19.8v-3.3H5a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3Z" opacity=".6" />
        <circle cx="7" cy="10.5" r="1.3" />
        <circle cx="10.5" cy="10.5" r="1.3" />
        <circle cx="14" cy="10.5" r="1.3" />
      </>
    ),
  },
} as const;

export type AppIconName = keyof typeof ICONS;
export const isAppIcon = (n: string): n is AppIconName => n in ICONS;

export function AppIcon({ name, className = "" }: { name: AppIconName; className?: string }) {
  const icon = ICONS[name];
  return (
    <span className={`app-icon ${className}`} style={{ "--c": icon.colour } as React.CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="app-icon-glyph" fill="currentColor">
        {icon.glyph}
      </svg>
    </span>
  );
}
