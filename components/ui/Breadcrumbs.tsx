import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items, invert = false }: { items: Crumb[]; invert?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1.5 text-xs ${invert ? "text-white/60" : "text-muted"}`}>
        <li>
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="h-3 w-3 opacity-50" />
            {item.href && i < items.length - 1 ? (
              <Link href={item.href} className="transition-colors hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <span className={invert ? "text-gold-soft" : "text-gold"}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
