"use client";

import { useEffect, useState } from "react";
import { site } from "@/content";

/** Live time in India. A fixed-width placeholder renders first, so nothing shifts. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: site.timeZone, hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <time className="inline-block min-w-[5ch] font-mono tnum" suppressHydrationWarning>
      {time ?? "--:--"}
    </time>
  );
}
