import type { Metadata } from "next";
import { BuiltBrowser } from "@/components/pages/BuiltParts";
import Image from "next/image";
import { PageHeader, UpNext } from "@/components/ui/PageParts";
import { builtPage as bp, fred } from "@/content";

export const metadata: Metadata = { title: bp.crumb, description: bp.lead, alternates: { canonical: "/built" } };

export default function BuiltPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={bp.crumb} title={bp.title} lead={bp.lead} art={<Image src="/fred/pose-laptop.webp" alt={fred.poseAlt} width={264} height={360} priority className="fred-pose mx-auto h-auto w-[150px] md:w-[180px]" />} />
      <div className="container-x pb-12 md:pb-16">
        <BuiltBrowser />
      </div>
      <UpNext from="/built" />
    </main>
  );
}
