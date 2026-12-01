import Link from "next/link";
import { PageHeader } from "@/components/ui/PageParts";
import { notFoundPage as nf } from "@/content";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <PageHeader crumb={nf.crumb} title={nf.title} lead={nf.lead} />
      <div className="container-x pb-24">
        <Link href="/" className="inline-flex h-12 items-center rounded-xl bg-ember px-6 font-semibold text-on-ember">
          {nf.cta}
        </Link>
      </div>
    </main>
  );
}
