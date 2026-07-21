"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Locality, Property, PropertyCategory, Purpose } from "@/lib/types";
import { properties as bundledProperties } from "@/content/properties";
import { localities as bundledLocalities } from "@/content/localities";
import PropertyCard from "./PropertyCard";
import { cn, formatPrice } from "@/lib/utils";

const categoryOptions: { value: PropertyCategory; label: string }[] = [
  { value: "independent-house", label: "Independent House" },
  { value: "villa", label: "Villa" },
  { value: "builder-floor", label: "Builder Floor" },
  { value: "plot", label: "Plot" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial-land", label: "Industrial Land" },
  { value: "agricultural-land", label: "Agricultural Land" },
  { value: "farmhouse", label: "Farmhouse" },
  { value: "warehouse", label: "Warehouse" },
  { value: "institutional-land", label: "Institutional Land" },
];

const purposeOptions: { value: Purpose; label: string }[] = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
  { value: "invest", label: "Invest" },
];

const statusOptions = [
  { value: "ready-to-move", label: "Ready to Move" },
  { value: "new-launch", label: "New Launch" },
  { value: "under-construction", label: "Under Construction" },
  { value: "resale", label: "Resale" },
];

const budgetSteps = [
  { label: "No max", value: Infinity },
  { label: "₹1 Cr", value: 10000000 },
  { label: "₹2 Cr", value: 20000000 },
  { label: "₹4 Cr", value: 40000000 },
  { label: "₹7 Cr", value: 70000000 },
  { label: "₹10 Cr+", value: 100000000 },
];

type Sort = "featured" | "price-asc" | "price-desc";

export default function PropertyExplorer({
  lockedCategory,
  heading = "listings",
  properties,
  localities,
}: {
  lockedCategory?: PropertyCategory;
  heading?: string;
  properties?: Property[];
  localities?: Locality[];
}) {
  const allProperties = properties ?? bundledProperties;
  const localityList = localities ?? bundledLocalities;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PropertyCategory | "">(lockedCategory ?? "");
  const [locality, setLocality] = useState("");
  const [purpose, setPurpose] = useState<Purpose | "">("");
  const [status, setStatus] = useState("");
  const [maxBudget, setMaxBudget] = useState<number>(Infinity);
  const [minBeds, setMinBeds] = useState<number>(0);
  const [sort, setSort] = useState<Sort>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let list: Property[] = allProperties.filter((p) => {
      if (lockedCategory && p.category !== lockedCategory) return false;
      if (category && p.category !== category) return false;
      if (locality && p.localitySlug !== locality) return false;
      if (purpose && p.purpose !== purpose) return false;
      if (status && p.status !== status) return false;
      if (p.price > maxBudget) return false;
      if (minBeds && (p.bedrooms ?? 0) < minBeds) return false;
      if (query) {
        const hay = `${p.title} ${p.locality} ${p.categoryLabel} ${p.tagline}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
  }, [query, category, locality, purpose, status, maxBudget, minBeds, sort, lockedCategory]);

  const reset = () => {
    setQuery("");
    setCategory(lockedCategory ?? "");
    setLocality("");
    setPurpose("");
    setStatus("");
    setMaxBudget(Infinity);
    setMinBeds(0);
    setSort("featured");
  };

  const activeCount =
    (category && !lockedCategory ? 1 : 0) +
    (locality ? 1 : 0) +
    (purpose ? 1 : 0) +
    (status ? 1 : 0) +
    (maxBudget !== Infinity ? 1 : 0) +
    (minBeds ? 1 : 0);

  const selectCls =
    "h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-foreground outline-none transition-colors focus:border-gold";

  return (
    <div>
      {/* Search + controls bar */}
      <div className="sticky top-20 z-20 -mx-1 mb-8 rounded-md border border-border bg-surface/95 p-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, sector or keyword…"
            className="h-11 flex-1 rounded-sm border border-border bg-background px-4 text-sm outline-none focus:border-gold"
          />
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-sm font-semibold transition-colors",
              showFilters || activeCount ? "border-gold bg-gold-tint text-gold" : "border-border text-foreground hover:border-gold"
            )}
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
            {activeCount > 0 && <span className="rounded-full bg-gold px-1.5 text-[10px] text-charcoal">{activeCount}</span>}
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={cn(selectCls, "h-11 w-auto")}>
            <option value="featured">Featured first</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {showFilters && (
          <div className="mt-3 grid gap-3 border-t border-border pt-3 sm:grid-cols-2 lg:grid-cols-3">
            {!lockedCategory && (
              <select value={category} onChange={(e) => setCategory(e.target.value as PropertyCategory)} className={selectCls}>
                <option value="">All property types</option>
                {categoryOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
            <select value={locality} onChange={(e) => setLocality(e.target.value)} className={selectCls}>
              <option value="">All locations</option>
              {localityList.map((l) => (
                <option key={l.slug} value={l.slug}>
                  {l.name}
                </option>
              ))}
            </select>
            <select value={purpose} onChange={(e) => setPurpose(e.target.value as Purpose)} className={selectCls}>
              <option value="">Any purpose</option>
              {purposeOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className={selectCls}>
              <option value="">Any status</option>
              {statusOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <select
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className={selectCls}
            >
              {budgetSteps.map((b) => (
                <option key={b.label} value={b.value}>
                  Budget: up to {b.label}
                </option>
              ))}
            </select>
            <select value={minBeds} onChange={(e) => setMinBeds(Number(e.target.value))} className={selectCls}>
              <option value={0}>Any bedrooms</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}+ Bedrooms
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Results header */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted">
          <span className="font-serif text-2xl text-foreground">{results.length}</span> {heading}
          {maxBudget !== Infinity && <span className="ml-1">under {formatPrice(maxBudget)}</span>}
        </p>
        {activeCount > 0 && (
          <button onClick={reset} className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:text-gold-soft">
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p, i) => (
            <PropertyCard key={p.slug} property={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-dashed border-border py-20 text-center">
          <p className="font-serif text-2xl text-foreground">No matches — yet</p>
          <p className="mt-2 text-sm text-muted">
            Our best inventory is often off-market. Tell us what you want and we&rsquo;ll find it.
          </p>
          <button onClick={reset} className="mt-5 text-sm font-semibold text-gold hover:text-gold-soft">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
