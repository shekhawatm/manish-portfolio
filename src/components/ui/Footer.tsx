import Link from "next/link";
import { footer } from "@/content";
import { LogoMark } from "./LogoMark";

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="container-x flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3 t-small text-muted">
          <LogoMark className="h-6 w-6" />© {new Date().getFullYear()} {footer.copyright}
        </p>
        <ul className="-ml-3 flex flex-wrap sm:ml-0">
          {footer.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center px-3 t-small text-muted transition-colors duration-200 hover:text-text">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
