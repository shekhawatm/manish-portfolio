"use client";

import { useState } from "react";
import { Owl, type Mood } from "../ui/Owl";

/** Ollie on the hero window: curious when you hover the window, excited on the owl itself. */
export function HeroOwl({ className = "" }: { className?: string }) {
  const [mood, setMood] = useState<Mood>("happy");
  return (
    <span className={className} onMouseEnter={() => setMood("excited")} onMouseLeave={() => setMood("happy")}>
      <Owl mood={mood} className="h-full w-full" />
    </span>
  );
}
