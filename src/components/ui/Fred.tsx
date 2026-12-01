import { fredSvg, type FredMood } from "@/lib/fred";

/** Fred, the Sourcing Hub's mascot. Decorative; pops a little each time his mood changes. */
export function Fred({ mood = "happy", prop, className = "" }: { mood?: FredMood; prop?: string; className?: string }) {
  return (
    <span
      key={mood + (prop ?? "")}
      className={`fred-wrap owl-pop inline-block ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: fredSvg(mood, prop) }}
    />
  );
}
