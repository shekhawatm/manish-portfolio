/**
 * Ollie, reduced to a mark: a flat owl face in the illustration style
 * (thin outline, flat ember / teal / gold shapes, rounded corners).
 */
export function OwlMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="var(--surface)" stroke="var(--hairline-strong)" />
      <path d="M8 12 L9.5 7 L13 10 Q16 9.2 19 10 L22.5 7 L24 12 Q25.5 14.5 25.5 17.5 Q25.5 25 16 26 Q6.5 25 6.5 17.5 Q6.5 14.5 8 12 Z" fill="var(--ill-ember)" />
      <circle cx="12.4" cy="16" r="3.6" fill="var(--canvas)" />
      <circle cx="19.6" cy="16" r="3.6" fill="var(--canvas)" />
      <circle cx="12.4" cy="16" r="1.5" fill="var(--ill-teal)" />
      <circle cx="19.6" cy="16" r="1.5" fill="var(--ill-teal)" />
      <path d="M14.8 19.6 L16 21.6 L17.2 19.6 Z" fill="var(--ill-gold)" />
    </svg>
  );
}
