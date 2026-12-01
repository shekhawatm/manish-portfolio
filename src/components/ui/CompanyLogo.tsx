import Image from "next/image";
import { companyLogos } from "@/content";

/**
 * A company as an app-style tile: its official logo when we have one, otherwise its
 * first letter on a calm tint. Decorative; the company name is always written beside it.
 */
export function CompanyLogo({ name, className = "", tint = "#475569" }: { name: string; className?: string; tint?: string }) {
  const logo = companyLogos[name];
  if (!logo) {
    return (
      <span className={`app-tile font-semibold ${className}`} style={{ background: tint }} aria-hidden="true">
        {name[0]}
      </span>
    );
  }
  return (
    <span className={`logo-tile ${logo.full ? "" : "logo-tile-pad"} ${className}`} aria-hidden="true">
      <Image src={logo.src} alt="" width={112} height={112} className="h-full w-full object-contain" />
    </span>
  );
}
