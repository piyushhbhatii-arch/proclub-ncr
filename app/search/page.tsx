import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import PropertyExplorer from "@/components/property/PropertyExplorer";
import { getProperties, getLocalities } from "@/lib/store.server";

export const metadata: Metadata = {
  title: "Advanced Property Search",
  description:
    "Search Greater Noida real estate by budget, property type, location, purpose, bedrooms and possession status with Pro Club NCR's advanced filters.",
};

export const dynamic = "force-dynamic";

export default async function SearchPage() {
  const [properties, localities] = await Promise.all([getProperties(), getLocalities()]);
  return (
    <>
      <PageHero
        eyebrow="Advanced Search"
        title="Find it by the numbers"
        lede="Budget, type, sector, purpose, bedrooms, status — narrow it down to exactly what fits."
        crumbs={[{ label: "Search" }]}
        image="https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2000&auto=format&fit=crop"
      />
      <section className="bg-background py-16">
        <Container>
          <PropertyExplorer heading="matches" properties={properties} localities={localities} />
        </Container>
      </section>
    </>
  );
}
