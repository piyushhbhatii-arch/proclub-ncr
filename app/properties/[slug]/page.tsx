import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  BedDouble,
  Building2,
  CalendarClock,
  Check,
  Compass,
  Layers,
  Maximize,
  MapPin,
} from "lucide-react";
import { getProperties, getLocalities } from "@/lib/store.server";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LazyMap from "@/components/ui/LazyMap";
import PropertyGallery from "@/components/property/PropertyGallery";
import ScheduleVisitForm from "@/components/property/ScheduleVisitForm";
import DetailActions from "@/components/property/DetailActions";
import PropertyCard from "@/components/property/PropertyCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProperties()).find((x) => x.slug === slug);
  if (!p) return { title: "Property Not Found" };
  return {
    title: `${p.title} · ${p.locality}`,
    description: `${p.tagline} ${p.categoryLabel} in ${p.locality}, Greater Noida — ${p.priceLabel ?? formatPrice(p.price)}.`,
    openGraph: { images: [p.image], title: p.title, description: p.tagline },
  };
}

const statusLabel: Record<string, string> = {
  "ready-to-move": "Ready to Move",
  "under-construction": "Under Construction",
  "new-launch": "New Launch",
  resale: "Resale",
};

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [properties, localities] = await Promise.all([getProperties(), getLocalities()]);
  const p = properties.find((x) => x.slug === slug);
  if (!p) notFound();

  const locality = localities.find((l) => l.slug === p.localitySlug);
  const related = properties.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const relatedFallback = related.length
    ? related
    : properties.filter((x) => x.slug !== p.slug).slice(0, 3);

  const specs = [
    { icon: Maximize, label: "Built-up Area", value: `${p.areaValue.toLocaleString("en-IN")} ${p.areaUnit}` },
    p.plotValue ? { icon: Layers, label: "Plot Size", value: `${p.plotValue} ${p.plotUnit}` } : null,
    p.bedrooms != null ? { icon: BedDouble, label: "Bedrooms", value: `${p.bedrooms}` } : null,
    p.bathrooms != null ? { icon: Bath, label: "Bathrooms", value: `${p.bathrooms}` } : null,
    p.facing ? { icon: Compass, label: "Facing", value: p.facing } : null,
    p.floors != null ? { icon: Building2, label: "Floors", value: `${p.floors}` } : null,
    p.possession ? { icon: CalendarClock, label: "Possession", value: p.possession } : null,
  ].filter(Boolean) as { icon: typeof Maximize; label: string; value: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.description,
    image: p.image,
    category: p.categoryLabel,
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-background pt-28">
        <Container className="pb-8">
          <Breadcrumbs
            items={[
              { label: "Properties", href: "/properties" },
              { label: p.categoryLabel, href: "/properties" },
              { label: p.title },
            ]}
          />

          <div className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold-tint px-3 py-1 text-xs font-semibold text-gold">
                {p.categoryLabel} · {statusLabel[p.status]}
              </span>
              <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight text-foreground">{p.title}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-muted">
                <MapPin className="h-4 w-4 text-gold" /> {p.address}
              </p>
            </div>
            <div className="text-left lg:text-right">
              <p className="font-serif text-4xl text-foreground">{p.priceLabel ?? formatPrice(p.price)}</p>
              {p.pricePerLabel && <p className="mt-1 text-sm text-muted">{p.pricePerLabel}</p>}
            </div>
          </div>
        </Container>
      </div>

      <Container className="grid gap-10 py-8 lg:grid-cols-[1.7fr_1fr]">
        {/* Left */}
        <div>
          <PropertyGallery images={p.gallery?.length ? p.gallery : [p.image]} alt={p.title} />

          {/* Specs */}
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3 lg:grid-cols-4">
            {specs.map((s) => (
              <div key={s.label} className="bg-surface p-4">
                <s.icon className="h-5 w-5 text-gold" />
                <p className="mt-2 text-[11px] uppercase tracking-wide text-muted">{s.label}</p>
                <p className="font-semibold text-foreground">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="mt-10">
            <h2 className="font-serif text-2xl text-foreground">About this property</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{p.description}</p>
            {p.highlights.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <span key={h} className="rounded-full border border-gold/30 bg-gold-tint px-3 py-1 text-xs font-medium text-gold">
                    {h}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Features */}
          <div className="mt-10">
            <h2 className="font-serif text-2xl text-foreground">Features</h2>
            <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <div key={f} className="flex items-center gap-3 border-b border-border pb-3 text-sm text-foreground">
                  <Check className="h-4 w-4 shrink-0 text-gold" /> {f}
                </div>
              ))}
            </div>
          </div>

          {p.amenities && p.amenities.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-foreground">Neighbourhood & amenities</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.amenities.map((a) => (
                  <span key={a} className="rounded-sm border border-border bg-surface px-3 py-1.5 text-sm text-muted">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Map */}
          <div className="mt-10">
            <h2 className="font-serif text-2xl text-foreground">Location</h2>
            <LazyMap query={p.mapQuery} label={p.locality} className="mt-5 h-80" />
            {locality && (
              <Link href={`/areas/${locality.slug}`} className="mt-4 inline-flex text-sm font-semibold text-gold hover:text-gold-soft">
                Explore {locality.name} locality guide →
              </Link>
            )}
          </div>
        </div>

        {/* Right — sticky enquiry */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-md border border-border bg-surface p-6 shadow-[var(--shadow-soft)]">
            <p className="font-serif text-2xl text-foreground">Book a private visit</p>
            <p className="mt-1 text-sm text-muted">Accompanied, at a time that suits you. No pressure.</p>
            <div className="mt-5">
              <ScheduleVisitForm propertyTitle={p.title} />
            </div>
            <div className="mt-5 border-t border-border pt-5">
              <DetailActions slug={p.slug} title={p.title} tagline={p.tagline} />
            </div>
            <div className="mt-5 rounded-sm bg-surface-2 p-4 text-center">
              <p className="text-xs text-muted">Prefer to talk?</p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1 block font-serif text-xl text-foreground hover:text-gold">
                {site.phone}
              </a>
            </div>
          </div>
        </aside>
      </Container>

      {/* Related */}
      <section className="bg-surface-2 py-16">
        <Container>
          <h2 className="font-serif text-3xl text-foreground">You may also like</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedFallback.map((rp, i) => (
              <PropertyCard key={rp.slug} property={rp} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
