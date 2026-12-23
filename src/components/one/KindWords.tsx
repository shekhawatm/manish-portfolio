"use client";

import { kindWords } from "@/content";
import { colorAt } from "@/lib/palette";
import { followPointer } from "./glow";

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

/** Two recommendations side by side, the same size. Name, role and company take one line each, so both cards line up.
    A card lights up under the cursor, like the numbers and the chart. */
export function KindWords() {
  return (
    <ul className="kind">
      {kindWords.items.slice(0, 2).map((q, i) => {
        const cut = q.role.lastIndexOf(", ");
        return (
          <li key={q.name} className="kind-card lit-card" onPointerEnter={followPointer} onPointerMove={followPointer}>
            <figure>
              <blockquote>
                <span className="kind-mark">“</span>
                {q.text.replaceAll("'", "’")}
                <span className="kind-mark">”</span>
              </blockquote>
              <figcaption>
                <span className="initials avatar-c" style={{ "--c": colorAt(i + 1) } as React.CSSProperties} aria-hidden="true">
                  {initials(q.name)}
                </span>
                <span className="min-w-0">
                  <span className="kind-name">{q.name}</span>
                  <span className="kind-role">
                    <span>{q.role.slice(0, cut)}</span> <span>{q.role.slice(cut + 2)}</span>
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
