"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Compass,
  Heart,
  MapPin,
  Maximize,
  Phone,
  Share2,
} from "lucide-react";
import type { Property } from "@/lib/types";
import { site } from "@/lib/site";
import { cn, formatPrice, whatsappLink } from "@/lib/utils";
import { toggleWishlist, useIsWishlisted } from "@/lib/wishlist";
import { WhatsApp } from "@/components/ui/BrandIcons";

const statusLabel: Record<Property["status"], string> = {
  "ready-to-move": "Ready to Move",
  "under-construction": "Under Construction",
  "new-launch": "New Launch",
  resale: "Resale",
};

export default function PropertyCard({ property, index = 0 }: { property: Property; index?: number }) {
  const [loaded, setLoaded] = useState(false);
  const wished = useIsWishlisted(property.slug);
  const href = `/properties/${property.slug}`;
  const url = `${site.url}${href}`;

  const waMsg = `Hello Pro Club NCR, I'm interested in "${property.title}" (${property.categoryLabel}, ${property.locality}). Please share more details.`;

  const onShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: property.title, text: property.tagline, url });
      } catch {
        /* user dismissed */
      }
    } else if (typeof navigator !== "undefined") {
      navigator.clipboard?.writeText(url);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-md border border-border bg-surface shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]"
    >
      {/* Image */}
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden">
        {!loaded && <div className="absolute inset-0 skeleton" />}
        <Image
          src={property.image}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onLoad={() => setLoaded(true)}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-80" />

        {/* Top badges */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="glass-dark rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            {property.categoryLabel}
          </span>
          <button
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(property.slug);
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full glass-dark text-white transition-transform hover:scale-110"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-gold text-gold")} />
          </button>
        </div>

        {/* Bottom price + status */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <div>
            <p className="font-serif text-2xl leading-none text-white">
              {property.priceLabel ?? formatPrice(property.price)}
            </p>
            {property.pricePerLabel && (
              <p className="mt-1 text-[11px] text-white/70">{property.pricePerLabel}</p>
            )}
          </div>
          <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-charcoal">
            {statusLabel[property.status]}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <Link href={href}>
          <h3 className="font-serif text-xl leading-snug text-foreground transition-colors group-hover:text-gold">
            {property.title}
          </h3>
        </Link>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-3.5 w-3.5 text-gold" />
          {property.locality}
        </p>

        {/* Specs */}
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-y border-border py-3 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-gold" />
            {property.areaValue.toLocaleString("en-IN")} {property.areaUnit}
          </span>
          {property.bedrooms != null && (
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-gold" />
              {property.bedrooms} Beds
            </span>
          )}
          {property.bathrooms != null && (
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-gold" />
              {property.bathrooms} Baths
            </span>
          )}
          {property.facing && (
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-4 w-4 text-gold" />
              {property.facing}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{property.tagline}</p>

        {property.possession && (
          <p className="mt-2 text-xs text-muted-2">
            Possession: <span className="text-foreground">{property.possession}</span>
          </p>
        )}

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2">
          <Link
            href={href}
            className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm bg-charcoal px-4 py-2.5 text-xs font-semibold text-[#f7f4ef] transition-colors hover:bg-gold hover:text-charcoal dark:bg-surface-2 dark:text-foreground"
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </Link>
          <a
            href={whatsappLink(site.whatsapp, waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            onClick={(e) => e.stopPropagation()}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-[#25D366] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10"
          >
            <WhatsApp className="h-4 w-4" />
          </a>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            aria-label="Call now"
            onClick={(e) => e.stopPropagation()}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            aria-label="Share"
            onClick={onShare}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
