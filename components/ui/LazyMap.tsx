"use client";

import { useState } from "react";
import { MapPin, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Click-to-load Google Maps façade. Avoids embedding a live iframe (and its
 * perpetual tile network + third-party JS) until the user asks for it —
 * better performance, Lighthouse and privacy. Loads the real embed on click.
 */
export default function LazyMap({
  query,
  label,
  zoom = 13,
  className,
}: {
  query: string;
  label?: string;
  zoom?: number;
  className?: string;
}) {
  const [active, setActive] = useState(false);
  const src = `https://www.google.com/maps?q=${query}&z=${zoom}&output=embed`;

  return (
    <div className={cn("relative overflow-hidden rounded-md border border-border bg-surface-2", className)}>
      {active ? (
        <iframe
          title={label ?? "Map"}
          src={src}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, var(--gold-tint), transparent 60%), repeating-linear-gradient(45deg, var(--surface) 0 22px, var(--surface-2) 22px 44px)",
          }}
          aria-label={`Load map${label ? ` for ${label}` : ""}`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-charcoal text-gold shadow-[var(--shadow-lift)] transition-transform duration-500 group-hover:scale-110">
            <MapPin className="h-7 w-7" />
          </span>
          <span className="flex items-center gap-2 rounded-full bg-charcoal/90 px-4 py-2 text-sm font-semibold text-[#f7f4ef]">
            <Play className="h-3.5 w-3.5 fill-gold text-gold" />
            {label ? `View ${label} on map` : "Load interactive map"}
          </span>
        </button>
      )}
    </div>
  );
}
