import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import PropertyExplorer from "@/components/property/PropertyExplorer";
import { getProperties, getLocalities } from "@/lib/store.server";

export const metadata: Metadata = {
  title: "Properties for Sale in Greater Noida",
  description:
    "Browse verified independent houses, villas, builder floors, plots, commercial, industrial and agricultural properties across Greater Noida with Pro Club NCR.",
};

export const dynamic = "force-dynamic";

export default async function PropertiesPage() {
  const [properties, localities] = await Promise.all([getProperties(), getLocalities()]);
  return (
    <>
      <PageHero
        eyebrow="The Collection"
        title="Every verified property, in one place"
        lede="Filter by budget, type, sector and purpose. What you don't see here, we'll often find off-market."
        crumbs={[{ label: "Properties" }]}
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
      />
      <section className="bg-background py-16">
        <Container>
          <PropertyExplorer heading="properties" properties={properties} localities={localities} />
        </Container>
      </section>
    </>
  );
}
