import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import LocalityCard from "@/components/locality/LocalityCard";
import LazyMap from "@/components/ui/LazyMap";
import { ButtonLink } from "@/components/ui/Button";
import { localityGroups } from "@/content/localities";
import { getLocalities } from "@/lib/store.server";
import type { Locality } from "@/lib/types";

export const metadata: Metadata = {
  title: "Areas We Serve — Greater Noida Locality Directory",
  description:
    "A complete directory of Greater Noida localities — Alpha, Beta, Gamma, Delta, Omega, Sigma, the numbered sectors, Swarna Nagari, NTPC and the university belt — with schools, hospitals, metro, market and investment insight.",
};

const anchors: Record<Locality["group"], string> = {
  greek: "greek",
  numbered: "numbered",
  township: "townships",
  landmark: "landmarks",
};

export const dynamic = "force-dynamic";

export default async function AreasPage() {
  const localities = await getLocalities();
  return (
    <>
      <PageHero
        eyebrow="Areas We Serve"
        title="Every sector of Greater Noida, known by name"
        lede={`A living directory of ${localities.length} localities — where to buy, what it costs, and why it's worth it.`}
        image="https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Areas" }]}
      />

      {/* Overview + map */}
      <section className="bg-background py-16">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="The Lay of the Land"
                title="One city, four kinds of address"
                lede="Greater Noida is planned around Greek-letter residential blocks, numbered sectors, institutional townships and the civic core. Each has its own character, price band and investment logic — and we know them all."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                {localityGroups.map((g) => (
                  <a
                    key={g.id}
                    href={`#${anchors[g.id]}`}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    {g.label}
                  </a>
                ))}
              </div>
            </div>
            <LazyMap query="Greater+Noida+Uttar+Pradesh" label="Greater Noida" zoom={12} className="h-[360px]" />
          </div>
        </Container>
      </section>

      {/* Groups */}
      {localityGroups.map((group, gi) => {
        const items = localities.filter((l) => l.group === group.id);
        if (!items.length) return null;
        return (
          <section
            key={group.id}
            id={anchors[group.id]}
            className={`scroll-mt-24 py-16 ${gi % 2 === 0 ? "bg-surface-2" : "bg-background"}`}
          >
            <Container>
              <div className="flex items-end justify-between gap-4">
                <SectionHeading eyebrow={`${items.length} localities`} title={group.label} lede={group.blurb} />
              </div>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((l) => (
                  <LocalityCard key={l.slug} locality={l} />
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-charcoal py-16 text-center text-[#f7f4ef]">
        <Container>
          <h2 className="mx-auto max-w-2xl font-serif text-3xl sm:text-4xl">Not sure which sector fits you?</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Tell us your budget and how you live. We&rsquo;ll point you to the two or three sectors that actually make sense — and the ones that don&rsquo;t.
          </p>
          <ButtonLink href="/contact" variant="gold" size="lg" className="mt-8">
            Talk to a local advisor
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
