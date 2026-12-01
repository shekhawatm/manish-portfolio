import { moodEmoji } from "@/content";
import { Owl, type Mood } from "./Owl";

/**
 * Ollie in one spot on the page: a mood, its emoji badge, a soft violet glow and a
 * shadow at its feet. Floats gently and lifts on hover; still when reduced motion is on.
 */
export function OllieSpot({ mood, className = "", follow = false }: { mood: Mood; className?: string; follow?: boolean }) {
  return (
    <div className={`mascot-stage relative mx-auto aspect-square ${className}`}>
      <span className="mascot-halo" aria-hidden="true" />
      <span className="mascot-shadow" aria-hidden="true" />
      <Owl mood={mood} follow={follow} className="mascot relative block h-full w-full" />
      <span key={mood} className="mascot-badge" aria-hidden="true">
        {moodEmoji[mood]}
      </span>
    </div>
  );
}
