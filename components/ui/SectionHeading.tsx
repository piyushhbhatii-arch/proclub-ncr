import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

/**
 * Consistent editorial section header: gold eyebrow, serif title, lede.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className,
  invert = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: string;
  align?: "left" | "center";
  className?: string;
  invert?: boolean;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={cn(
            "mt-5 font-serif text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05]",
            invert ? "text-[#f7f4ef]" : "text-foreground"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "mt-5 text-base leading-relaxed sm:text-lg",
              invert ? "text-white/70" : "text-muted"
            )}
          >
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
