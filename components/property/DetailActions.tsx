"use client";

import { Heart, Phone, Share2 } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { toggleWishlist, useIsWishlisted } from "@/lib/wishlist";

export default function DetailActions({ slug, title, tagline }: { slug: string; title: string; tagline: string }) {
  const wished = useIsWishlisted(slug);
  const url = `${site.url}/properties/${slug}`;

  const onShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: tagline, url });
      } catch {
        /* dismissed */
      }
    } else {
      navigator.clipboard?.writeText(url);
    }
  };

  const btn = "inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold";

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => toggleWishlist(slug)} className={cn(btn, wished && "border-gold text-gold")}>
        <Heart className={cn("h-4 w-4", wished && "fill-gold")} /> {wished ? "Saved" : "Save"}
      </button>
      <button onClick={onShare} className={btn}>
        <Share2 className="h-4 w-4" /> Share
      </button>
      <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={btn}>
        <Phone className="h-4 w-4" /> Call
      </a>
    </div>
  );
}
