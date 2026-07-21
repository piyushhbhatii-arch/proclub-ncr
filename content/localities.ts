import type { Locality } from "@/lib/types";
import data from "@/data/localities.json";

/**
 * Greater Noida locality directory, stored in `data/localities.json`
 * (editable via the admin CMS, bundled at build time).
 */
export const localities = data as unknown as Locality[];

export function getLocality(slug: string) {
  return localities.find((l) => l.slug === slug);
}

export function getFeaturedLocalities() {
  return localities.filter((l) => l.featured);
}

export const localityGroups: { id: Locality["group"]; label: string; blurb: string }[] = [
  { id: "greek", label: "Greek Sectors", blurb: "Alpha, Beta, Gamma, Delta, Omega and the residential heart of the city." },
  { id: "numbered", label: "Numbered Sectors", blurb: "Premium plotted addresses like Sector 36, 37 and the Pi belt." },
  { id: "township", label: "Townships & Colonies", blurb: "Swarna Nagari, NTPC, NSG and the university belt." },
  { id: "landmark", label: "Landmark Belts", blurb: "Pari Chowk and the civic-commercial core." },
];
