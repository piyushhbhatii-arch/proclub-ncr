import type { Property } from "@/lib/types";
import data from "@/data/properties.json";

/**
 * Properties are stored in `data/properties.json` (editable via the admin CMS
 * and bundled at build time). This module types and exposes them.
 */
export const properties = data as unknown as Property[];

export function getFeaturedProperties() {
  return properties.filter((p) => p.featured);
}

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function getPropertiesByCategory(category: Property["category"]) {
  return properties.filter((p) => p.category === category);
}
