import { journey } from "@/content";

/** Five calm tints, cycled across the company tiles (letters only, no logos). */
const tints = ["#7c6cf0", "#2f8f83", "#c7922c", "#4f8cf0", "#e0699b"];

/** A slow row of app-style tiles for the companies I've hired for and alongside. */
export function CompanyWall() {
  const row = journey.companies;
  return (
    <div className="reveal mt-16 md:mt-24">
      <p className="t-label">{journey.logoRowTitle}</p>
      <p className="sr-only">{row.join(", ")}</p>
      <div className="marquee relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]" aria-hidden="true">
        <ul className="marquee-track flex w-max gap-6">
          {[...row, ...row].map((c, i) => (
            <li key={`${c}-${i}`} className="flex w-[96px] flex-col items-center gap-2">
              <span className="app-tile h-14 w-14 text-[20px] font-semibold" style={{ background: tints[i % tints.length] }}>
                {c[0]}
              </span>
              <span className="whitespace-nowrap text-[13px] text-muted">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
