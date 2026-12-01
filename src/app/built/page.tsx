import type { Metadata } from "next";
import { BuiltBrowser } from "@/components/pages/BuiltParts";
import { OllieSpot } from "@/components/ui/OllieSpot";
import { PageHeader, UpNext } from "@/components/ui/PageParts";
import { builtPage as bp, ollie } from "@/content";

export const metadata: Metadata = { title: bp.crumb, description: bp.lead, alternates: { canonical: "/built" } };

export default function BuiltPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={bp.crumb} title={bp.title} lead={bp.lead} art={<OllieSpot mood={ollie.spots.built} className="w-[150px] md:w-[180px]" />} />
      <div className="container-x pb-12 md:pb-16">
        <BuiltBrowser />
      </div>
      <UpNext from="/built" />
    </main>
  );
}
