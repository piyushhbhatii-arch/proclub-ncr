import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

const button = cva(
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans text-sm font-semibold tracking-wide transition-all duration-500 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        primary:
          "bg-charcoal text-[#f7f4ef] hover:bg-gold hover:text-charcoal dark:bg-gold dark:text-charcoal dark:hover:bg-gold-soft",
        gold: "bg-gold text-charcoal hover:bg-gold-soft",
        outline:
          "border border-foreground/25 text-foreground hover:border-gold hover:text-gold",
        ghost: "text-foreground hover:text-gold",
        light: "bg-[#f7f4ef] text-charcoal hover:bg-white",
      },
      size: {
        sm: "h-10 px-5 text-xs",
        md: "h-12 px-7",
        lg: "h-14 px-9 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type BaseProps = VariantProps<typeof button> & { className?: string };

export function Button({
  variant,
  size,
  className,
  ...props
}: BaseProps & ComponentProps<"button">) {
  return <button className={cn(button({ variant, size }), className)} {...props} />;
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: BaseProps & ComponentProps<typeof Link>) {
  return <Link className={cn(button({ variant, size }), className)} {...props} />;
}
