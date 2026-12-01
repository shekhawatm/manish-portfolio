import Link from "next/link";
import { PageHeader } from "@/components/ui/PageParts";
import { notFoundPage as nf } from "@/content";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={nf.crumb} title={nf.title} lead={nf.lead} />
      <div className="container-x pb-24">
        <Link href="/" className="btn-gloss h-12 px-6 text-[15px]">
          {nf.cta}
        </Link>
      </div>
    </main>
  );
}
