import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Wordmark logo. Serif "Pro Club" + tracked "NCR" with a gold ligature dot.
 */
export default function Logo({ invert = false, className }: { invert?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Pro Club NCR — home" className={cn("group inline-flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-serif text-2xl leading-none tracking-tight transition-colors",
          invert ? "text-[#f7f4ef]" : "text-foreground"
        )}
      >
        Pro&nbsp;Club
      </span>
      <span className="h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-gold transition-transform duration-500 group-hover:scale-150" />
      <span
        className={cn(
          "font-sans text-[0.7rem] font-semibold uppercase tracking-[0.35em]",
          invert ? "text-white/70" : "text-muted"
        )}
      >
        NCR
      </span>
    </Link>
  );
}
