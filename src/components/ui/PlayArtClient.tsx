"use client";

import { useRef, useState } from "react";
import { ui } from "@/content";

/** Plays an illustration's animation on click, tap or Enter; hover plays it too (see globals.css). */
export function PlayArtClient({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number>(0);
  const play = () => {
    setPlaying(false);
    window.clearTimeout(timer.current);
    requestAnimationFrame(() => {
      setPlaying(true);
      timer.current = window.setTimeout(() => setPlaying(false), 1800);
    });
  };
  return (
    <button
      type="button"
      onClick={play}
      aria-label={`${ui.playArt} ${label}`}
      className={`play-art block w-full cursor-pointer rounded-2xl ${playing ? "playing" : ""} ${className}`}
    >
      {children}
    </button>
  );
}
