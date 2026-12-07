import { journey } from "@/content";
import { CompanyLogo } from "../ui/CompanyLogo";

/** A still, quiet row of the companies I've hired for and alongside. */
export function CompanyWall() {
  const row = journey.companies;
  return (
    <div className="reveal mt-20 md:mt-28">
      <p className="t-label">{journey.logoRowTitle}</p>
      <ul className="mx-auto mt-6 flex max-w-[880px] flex-wrap items-center justify-center gap-x-6 gap-y-4">
        {row.map((c) => (
          <li key={c} className="flex items-center gap-2">
            <CompanyLogo name={c} className="h-6 w-6 text-[11px]" />
            <span className="whitespace-nowrap text-[14px] text-muted">{c}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
