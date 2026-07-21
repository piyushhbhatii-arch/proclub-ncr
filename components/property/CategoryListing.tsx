import type { PropertyCategory } from "@/lib/types";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import PropertyExplorer from "@/components/property/PropertyExplorer";
import { getProperties, getLocalities } from "@/lib/store.server";

/** Shared shell for category-specific listing pages. */
export default async function CategoryListing({
  category,
  eyebrow,
  title,
  lede,
  image,
  intro,
  heading,
  crumbLabel,
}: {
  category: PropertyCategory;
  eyebrow: string;
  title: React.ReactNode;
  lede: string;
  image: string;
  intro?: React.ReactNode;
  heading: string;
  crumbLabel: string;
}) {
  const [properties, localities] = await Promise.all([getProperties(), getLocalities()]);
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} lede={lede} image={image} crumbs={[{ label: "Properties", href: "/properties" }, { label: crumbLabel }]} />
      <section className="bg-background py-16">
        <Container>
          {intro && <div className="mb-12 max-w-3xl text-lg leading-relaxed text-muted">{intro}</div>}
          <PropertyExplorer lockedCategory={category} heading={heading} properties={properties} localities={localities} />
        </Container>
      </section>
    </>
  );
}
