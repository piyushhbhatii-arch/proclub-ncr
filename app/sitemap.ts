import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { properties } from "@/content/properties";
import { localities } from "@/content/localities";
import { posts } from "@/content/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/properties",
    "/independent-houses",
    "/commercial",
    "/agricultural-land",
    "/industrial-land",
    "/farmhouses",
    "/areas",
    "/investment",
    "/search",
    "/about",
    "/contact",
    "/blog",
    "/faq",
    "/careers",
    "/privacy",
    "/terms",
    "/tools/emi-calculator",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const propertyRoutes = properties.map((p) => ({
    url: `${base}/properties/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const localityRoutes = localities.map((l) => ({
    url: `${base}/areas/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...propertyRoutes, ...localityRoutes, ...blogRoutes];
}
