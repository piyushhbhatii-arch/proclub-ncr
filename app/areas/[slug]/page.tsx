import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Building2,
  GraduationCap,
  Hospital,
  Landmark,
  MapPin,
  Sparkles,
  Train,
  TrendingUp,
} from "lucide-react";
import { getLocalities, getProperties } from "@/lib/store.server";
import Container from "@/components/ui/Container";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LazyMap from "@/components/ui/LazyMap";
import { ButtonLink } from "@/components/ui/Button";
import PropertyCard from "@/components/property/PropertyCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = (await getLocalities()).find((x) => x.slug === slug);
  if (!l) return { title: "Locality Not Found" };
  return {
    title: `${l.name}, Greater Noida — Property, Schools, Metro & Investment`,
    description: `${l.headline} Explore ${l.name}: ${l.propertyTypes.join(", ")}, price band ${l.priceBand}, schools, hospitals, metro and investment potential.`,
    openGraph: { images: [l.image], title: l.name, description: l.headline },
  };
}

export default async function LocalityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [localities, properties] = await Promise.all([getLocalities(), getProperties()]);
  const l = localities.find((x) => x.slug === slug);
  if (!l) notFound();

  const inArea = properties.filter((p) => p.localitySlug === l.slug);
  const nearby = localities.filter((x) => x.group === l.group && x.slug !== l.slug).slice(0, 4);

  const factCards = [
    { icon: Building2, label: "Property Types", value: l.propertyTypes.join(" · ") },
    { icon: TrendingUp, label: "Price Band", value: l.priceBand },
    { icon: Sparkles, label: "Investment", value: l.investmentPotential },
    { icon: Train, label: "Metro", value: l.metro },
  ];

  const lists = [
    { icon: GraduationCap, title: "Schools", items: l.schools },
    { icon: Hospital, title: "Hospitals", items: l.hospitals },
    { icon: Landmark, title: "Landmarks", items: l.landmarks },
    { icon: MapPin, title: "Connectivity", items: l.connectivity },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-charcoal pb-12 pt-36">
        <Image src={l.image} alt={l.name} fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
        <Container className="relative">
          <Breadcrumbs items={[{ label: "Areas", href: "/areas" }, { label: l.name }]} invert />
          <p className="eyebrow mt-6 text-gold-soft">{l.groupLabel} · Greater Noida</p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5rem)] font-light text-[#f7f4ef]">{l.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">{l.headline}</p>
        </Container>
      </section>

      {/* Quick facts */}
      <section className="border-b border-border bg-surface">
        <Container>
          <div className="grid grid-cols-2 gap-px overflow-hidden bg-border lg:grid-cols-4">
            {factCards.map((f) => (
              <div key={f.label} className="bg-surface p-6">
                <f.icon className="h-5 w-5 text-gold" />
                <p className="mt-3 text-[11px] uppercase tracking-wide text-muted">{f.label}</p>
                <p className="mt-1 text-sm font-semibold leading-snug text-foreground">{f.value}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Body */}
      <section className="bg-background py-16">
        <Container className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="font-serif text-3xl text-foreground">Overview</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{l.overview}</p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 font-serif text-xl text-foreground">
                  <Sparkles className="h-5 w-5 text-gold" /> Lifestyle
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{l.lifestyle}</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-serif text-xl text-foreground">
                  <TrendingUp className="h-5 w-5 text-gold" /> Investment Potential
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-foreground">{l.investmentPotential}.</span> {l.investmentNote}
                </p>
              </div>
            </div>

            {/* Detail lists */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {lists.map((group) => (
                <div key={group.title} className="rounded-md border border-border bg-surface p-6">
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-gold">
                    <group.icon className="h-4 w-4" /> {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-10">
              <h3 className="font-serif text-2xl text-foreground">On the map</h3>
              <LazyMap query={l.mapQuery} label={l.name} className="mt-5 h-80" />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-md border border-border bg-surface p-6 shadow-[var(--shadow-soft)]">
              <p className="font-serif text-2xl text-foreground">Interested in {l.name}?</p>
              <p className="mt-2 text-sm text-muted">
                We have inventory and off-market leads across this sector. Tell us your budget and we&rsquo;ll send a curated shortlist.
              </p>
              <ButtonLink href="/contact" variant="primary" className="mt-5 w-full">
                Request a shortlist
              </ButtonLink>
              <ButtonLink href="/properties" variant="outline" className="mt-3 w-full">
                Browse all properties
              </ButtonLink>
            </div>

            {nearby.length > 0 && (
              <div className="mt-6 rounded-md border border-border bg-surface p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-gold">Nearby localities</p>
                <ul className="mt-4 space-y-2">
                  {nearby.map((n) => (
                    <li key={n.slug}>
                      <Link href={`/areas/${n.slug}`} className="flex items-center justify-between text-sm text-muted hover:text-gold">
                        {n.name} <span className="text-xs text-muted-2">{n.priceBand}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </Container>
      </section>

      {/* Properties in this area */}
      {inArea.length > 0 && (
        <section className="bg-surface-2 py-16">
          <Container>
            <h2 className="font-serif text-3xl text-foreground">Available in {l.name}</h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {inArea.map((p, i) => (
                <PropertyCard key={p.slug} property={p} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
