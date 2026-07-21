import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import LocalityCard from "@/components/locality/LocalityCard";
import LazyMap from "@/components/ui/LazyMap";
import { ButtonLink } from "@/components/ui/Button";
import { getLocalities } from "@/lib/store.server";

export default async function Locations() {
  const localities = await getLocalities();
  const featured = localities.filter((l) => l.featured).slice(0, 4);
  return (
    <section className="bg-surface-2 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Independent House Locations"
            title={<>We know every sector of Greater Noida</>}
            lede={`A living directory of ${localities.length}+ localities — from the founding Greek sectors to Swarna Nagari and the university belt.`}
          />
          <ButtonLink href="/areas" variant="ghost" className="shrink-0 self-start sm:self-auto">
            Browse all areas <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Map (click-to-load façade for performance) */}
          <Reveal className="relative min-h-[360px]">
            <LazyMap query="Greater+Noida+Uttar+Pradesh" label="Greater Noida" zoom={12} className="h-full min-h-[360px]" />
            <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-semibold text-foreground">
              <MapPin className="h-3.5 w-3.5 text-gold" /> Greater Noida, U.P.
            </div>
          </Reveal>

          {/* Featured localities */}
          <div className="grid grid-cols-2 gap-4">
            {featured.map((l) => (
              <LocalityCard key={l.slug} locality={l} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {localities.slice(0, 16).map((l) => (
            <Link
              key={l.slug}
              href={`/areas/${l.slug}`}
              className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-gold hover:text-gold"
            >
              {l.name}
            </Link>
          ))}
          <Link
            href="/areas"
            className="rounded-full bg-charcoal px-3.5 py-1.5 text-xs font-semibold text-[#f7f4ef] transition-colors hover:bg-gold hover:text-charcoal dark:bg-surface"
          >
            +{localities.length - 16} more →
          </Link>
        </div>
      </Container>
    </section>
  );
}
