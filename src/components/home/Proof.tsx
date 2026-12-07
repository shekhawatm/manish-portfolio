import { proof } from "@/content";
import { CountUp } from "../ui/CountUp";
import { SectionHeader } from "../ui/SectionHeader";

/** Three numbers in one quiet row, each with its source. */
export function Proof() {
  return (
    <section id="proof" aria-labelledby="proof-title" className="section border-t border-hairline">
      <div className="container-x">
        <SectionHeader id="proof" label={proof.label} title={proof.title} lead={proof.lead} />
        <ul className="mt-8 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-0">
          {proof.items.map((p, i) => (
            <li
              key={p.label}
              className={`reveal flex flex-col border-t border-hairline pt-5 md:border-t-0 md:pt-0 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
            >
              <p className="text-[44px] font-semibold leading-none tracking-[-0.045em] text-text tnum md:text-[64px]">
                <CountUp to={p.value} suffix={p.suffix} />
              </p>
              <h3 className="mt-3 text-[16px] md:mt-5 font-medium text-text">{p.label}</h3>
              <p className="mt-1 t-small text-muted">{p.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
