"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { closing, helloPage as hp } from "@/content";

/** The email as one big copy button. Pressing C anywhere on the page copies it too. */
export function BigEmail() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(closing.email);
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      window.location.href = `mailto:${closing.email}`;
    }
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key.toLowerCase() === "c" && !document.querySelector("[role=dialog]")) copy();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });
  return (
    <button
      type="button"
      onClick={copy}
      aria-keyshortcuts="C"
      className="card lift spotlight group flex w-full items-center justify-between gap-4 text-left"
    >
      <span className="min-w-0">
        {/* if it must wrap on a narrow phone, it wraps at the @, never mid-word */}
        <span className="block break-words text-[18px] font-semibold tracking-[-0.02em] text-text sm:text-[24px] md:text-[32px]">
          {closing.email.split("@")[0]}
          <wbr />@{closing.email.split("@")[1]}
        </span>
        <span className="mt-2 flex items-center gap-2 t-small text-muted" aria-live="polite">
          {done ? (
            hp.copied
          ) : (
            <>
              <kbd className="keycap">C</kbd> {hp.copyHint}
            </>
          )}
        </span>
      </span>
      <span className="icon-chip">
        {done ? <Check className="h-4 w-4 text-ember" strokeWidth={1.5} aria-hidden="true" /> : <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />}
      </span>
    </button>
  );
}
