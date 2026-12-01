"use client";

import { ArrowRight, Check, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ask } from "@/content";
import { fred } from "@/content";
import { Fred } from "../ui/Fred";
import { FredPose, type Pose } from "../ui/FredPose";
import { Owl } from "../ui/Owl";
import { SectionHeader } from "../ui/SectionHeader";

/**
 * A chat window in the style of an AI chat app, layered over a second window for
 * depth. Questions on the left; the answer shows the steps taken, then the reply.
 */
/** Fred's pose for each question, in order. */
const POSES: Pose[] = ["call", "rec", "capture", "tasks", "email"];

export function Ask() {
  const [i, setI] = useState(0);
  const t = ask.threads[i];

  return (
    <section id="ask" aria-labelledby="ask-title" className="section border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="ask" title={ask.title} lead={ask.lead} />

        <div className="reveal panel-in relative mt-28 md:mt-16 md:pl-10 md:pt-10">
          {/* Fred perches on the chat window and changes pose with each question */}
          <div key={i} className="owl-pop absolute -top-[100px] right-4 z-10 h-[112px] md:-top-[60px] md:right-8">
            <FredPose pose={POSES[i % POSES.length]} fit="height" className="h-full" />
          </div>
          {/* the layer behind: a dimmed window, offset up and left */}
          <div className="window absolute inset-0 hidden origin-top-left scale-[0.96] opacity-50 md:block md:-translate-x-10 md:-translate-y-10" aria-hidden="true">
            <div className="flex h-11 items-center gap-3 border-b border-hairline bg-surface px-4">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-hairline-strong" />
              </span>
              <span className="t-small text-muted">{ask.backTitle}</span>
            </div>
          </div>

          {/* the chat window */}
          <div className="window relative grid grid-cols-[minmax(0,1fr)] md:grid-cols-[240px_minmax(0,1fr)]">
            <aside className="hidden border-r border-hairline bg-surface p-2 md:block">
              <p className="t-label px-3 pb-2 pt-2">{ask.questionsLabel}</p>
              <ul role="list">
                {ask.threads.map((th, j) => (
                  <li key={th.q}>
                    <button
                      type="button"
                      aria-pressed={j === i}
                      onClick={() => setI(j)}
                      className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-3 py-2 text-left t-small transition-colors duration-200 ${
                        j === i ? "bg-hairline text-text" : "text-muted hover:text-text"
                      }`}
                    >
                      <MessageSquare className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span className="truncate">{th.q}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="flex min-h-[380px] min-w-0 flex-col">
              <div className="flex h-14 items-center gap-3 border-b border-hairline px-4">
                {t.guide === "fred" ? (
                  <Fred mood="excited" className="h-8 w-8" />
                ) : (
                  <Owl className="h-8 w-8" follow={false} mood={(["happy", "proud", "excited", "thinking", "wink"] as const)[i % 5]} />
                )}
                <div className="min-w-0">
                  <p className="t-small text-text">{t.guide === "fred" ? fred.askTitle : ask.windowTitle}</p>
                  <p className="truncate text-[12px] text-muted">{t.guide === "fred" ? fred.askSub : ask.windowSub}</p>
                </div>
              </div>

              {/* phones: questions as chips */}
              <div className="flex gap-2 overflow-x-auto border-b border-hairline p-3 [scrollbar-width:none] md:hidden">
                {ask.threads.map((th, j) => (
                  <button
                    key={th.q}
                    type="button"
                    aria-pressed={j === i}
                    onClick={() => setI(j)}
                    className={`inline-flex h-11 shrink-0 items-center rounded-lg border px-3 t-small ${
                      j === i ? "border-hairline-strong bg-surface text-text" : "border-hairline text-muted"
                    }`}
                  >
                    {th.q}
                  </button>
                ))}
              </div>

              <div key={i} className="msg-in flex flex-1 flex-col gap-4 p-4 md:p-6" aria-live="polite">
                <p className="ml-auto max-w-[85%] rounded-xl border border-hairline bg-surface px-4 py-3 t-small text-text">{t.q}</p>
                <ul className="space-y-2">
                  {t.steps.map((s) => (
                    <li key={s} className="flex items-center gap-2 t-small text-muted">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-md border border-hairline bg-surface">
                        <Check className="h-3 w-3 text-ember" strokeWidth={2} aria-hidden="true" />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="measure text-text">{t.a}</p>
                <Link href={t.link.href} className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start text-ember">
                  {t.link.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
