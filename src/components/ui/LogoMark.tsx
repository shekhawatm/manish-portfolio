/**
 * The site mark: a flat orange squircle with a single-stroke "M".
 * The same drawing is used for the favicon (app/icon.svg) and home-screen icon.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#ff6a55" />
      <path d="M18 44V21.5l14 15 14-15V44" fill="none" stroke="#1a0d03" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
