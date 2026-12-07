import { Owl, type Mood } from "./Owl";

/** Ollie in one spot on the page: just the owl, in a mood. Still when reduced motion is on. */
export function OllieSpot({ mood, className = "", follow = false }: { mood: Mood; className?: string; follow?: boolean }) {
  return (
    <div className={`relative mx-auto aspect-square ${className}`}>
      <Owl mood={mood} follow={follow} className="relative block h-full w-full" />
    </div>
  );
}
