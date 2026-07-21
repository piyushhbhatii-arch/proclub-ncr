import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import PropertyCard from "@/components/property/PropertyCard";
import { getProperties } from "@/lib/store.server";
import { ArrowUpRight } from "lucide-react";

export default async function FeaturedProperties() {
  const featured = (await getProperties()).filter((p) => p.featured).slice(0, 6);
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="The Signature Collection"
            title={<>Homes that don&rsquo;t come to market twice</>}
            lede="A hand-picked selection of our finest current listings across Greater Noida's most sought-after sectors."
          />
          <ButtonLink href="/properties" variant="ghost" className="shrink-0 self-start sm:self-auto">
            View all properties <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((property, i) => (
            <PropertyCard key={property.slug} property={property} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
