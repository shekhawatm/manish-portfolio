import Image from "next/image";
import { companyLogos } from "@/content";

/**
 * A company as an app-style tile: its official logo when we have one, otherwise its
 * initials on a soft tint of its own colour. Decorative; the company name is always written beside it.
 */
export function CompanyLogo({ name, className = "", tint = "#475569", mark }: { name: string; className?: string; tint?: string; mark?: string }) {
  const logo = companyLogos[name];
  if (!logo) {
    return (
      <span className={`app-tile font-semibold tracking-[-0.02em] ${className}`} style={{ "--c": tint } as React.CSSProperties} aria-hidden="true">
        {mark ?? name[0]}
      </span>
    );
  }
  return (
    <span className={`logo-tile ${logo.full ? "" : "logo-tile-pad"} ${className}`} aria-hidden="true">
      <Image src={logo.src} alt="" width={112} height={112} className="h-full w-full object-contain" />
    </span>
  );
}
