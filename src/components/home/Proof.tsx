import { proof } from "@/content";
import { CountUp } from "../ui/CountUp";
import { SectionHeader } from "../ui/SectionHeader";

export function Proof() {
  return (
    <section id="proof" data-mood="blue" aria-labelledby="proof-title" className="section mood-wash border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="proof" label={proof.label} title={proof.title} lead={proof.lead} />
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {proof.items.map((p, i) => (
            <li key={p.label} className="reveal card lift spotlight flex h-full flex-col" style={{ "--i": i } as React.CSSProperties}>
              <p className="font-mono text-[48px] leading-none tracking-[-0.04em] text-ember tnum md:text-[56px]">
                <CountUp to={p.value} suffix={p.suffix} />
              </p>
              <h3 className="t-card mt-6">{p.label}</h3>
              <p className="mt-2 t-small text-muted">{p.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
