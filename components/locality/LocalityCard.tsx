import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, TrendingUp } from "lucide-react";
import type { Locality } from "@/lib/types";

export default function LocalityCard({ locality }: { locality: Locality }) {
  return (
    <Link
      href={`/areas/${locality.slug}`}
      className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-md"
    >
      <Image
        src={locality.image}
        alt={locality.name}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />

      <div className="absolute right-3 top-3">
        <span className="inline-flex items-center gap-1 rounded-full glass-dark px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          <TrendingUp className="h-3 w-3 text-gold" />
          {locality.investmentPotential}
        </span>
      </div>

      <div className="relative p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
          {locality.groupLabel}
        </p>
        <h3 className="mt-1 font-serif text-2xl text-white">{locality.name}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
          <MapPin className="h-3 w-3" /> {locality.priceBand}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
          Explore locality <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
