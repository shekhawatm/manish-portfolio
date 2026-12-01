/**
 * The site mark: a glossy app-style squircle in violet with a single-stroke "M".
 * The same drawing is used for the favicon (app/icon.svg) and home-screen icon.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a99bff" />
          <stop offset="1" stopColor="#5b46d6" />
        </linearGradient>
        <linearGradient id="lm-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".38" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#lm-bg)" />
      <rect width="64" height="64" rx="16" fill="url(#lm-shine)" />
      <rect x=".75" y=".75" width="62.5" height="62.5" rx="15.25" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="1.5" />
      <path d="M18 44V21.5l14 15 14-15V44" fill="none" stroke="#1d1352" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 1.5)" />
      <path d="M18 44V21.5l14 15 14-15V44" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
