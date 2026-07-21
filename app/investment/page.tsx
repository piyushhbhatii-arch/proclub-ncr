import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import PropertyCard from "@/components/property/PropertyCard";
import { ButtonLink } from "@/components/ui/Button";
import { getProperties } from "@/lib/store.server";
import { TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Investment Opportunities in Greater Noida",
  description:
    "Curated high-yield real estate investments in Greater Noida — land on the Yamuna Expressway airport corridor, leased commercial, and appreciating plots, advised by Pro Club NCR.",
};

const drivers = [
  { title: "Noida International Airport", detail: "Asia's largest planned airport at Jewar, driving jobs, logistics and land demand across the southern corridor.", metric: "Operational horizon" },
  { title: "Film City & Media Hub", detail: "A 1,000-acre entertainment township adding a new economic anchor to the region.", metric: "1,000 acres" },
  { title: "Dedicated Freight Corridors", detail: "The junction of the Eastern and Western DFCs makes Greater Noida a national logistics node.", metric: "DFC junction" },
  { title: "Aqua Line Metro & Expressways", detail: "Direct links to Noida and Delhi, plus the Yamuna and Noida–Greater Noida expressways.", metric: "Multi-modal" },
];

const strategies = [
  { horizon: "Long hold · Highest upside", title: "Agricultural & land banking", body: "Parcels on the airport axis with the steepest appreciation curve. Least liquid, most rewarding for patient capital." },
  { horizon: "Cash flow", title: "Leased commercial", body: "Income-producing shops and offices in proven belts. Yields from day one, with resale liquidity." },
  { horizon: "Balanced", title: "Plots in established sectors", body: "GNIDA-planned plots in Sector 36, Delta and the Greek belt — steady appreciation with self-use optionality." },
];

export const dynamic = "force-dynamic";

export default async function InvestmentPage() {
  const picks = (await getProperties()).filter((p) => p.purpose === "invest");
  return (
    <>
      <PageHero
        eyebrow="Investment"
        title="Buy where the map is being redrawn"
        lede="Greater Noida is being reshaped by an airport, a film city and freight corridors. We help you enter with clean title and clear eyes."
        image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Investment" }]}
      />

      {/* Drivers */}
      <section className="bg-background py-16">
        <Container>
          <SectionHeading eyebrow="Why Here, Why Now" title="Four forces pulling capital in" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {drivers.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06} className="rounded-md border border-border bg-surface p-7">
                <div className="flex items-center justify-between">
                  <TrendingUp className="h-6 w-6 text-gold" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted">{d.metric}</span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-foreground">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Strategies */}
      <section className="bg-surface-2 py-16">
        <Container>
          <SectionHeading eyebrow="Match Your Horizon" title="Three ways to invest — pick your risk" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {strategies.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="flex flex-col rounded-md border border-border bg-surface p-8">
                <span className="text-xs font-semibold uppercase tracking-wide text-gold">{s.horizon}</span>
                <h3 className="mt-3 font-serif text-2xl text-foreground">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Picks */}
      <section className="bg-background py-16">
        <Container>
          <SectionHeading eyebrow="Curated Picks" title="Investment-grade opportunities" lede="A selection of current investment listings. Our best land leads are often off-market — ask us." />
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {picks.map((p, i) => (
              <PropertyCard key={p.slug} property={p} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-charcoal py-16 text-center text-[#f7f4ef]">
        <Container>
          <h2 className="mx-auto max-w-2xl font-serif text-3xl sm:text-4xl">Let&rsquo;s build your position — properly</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Corridor-level intelligence, parcel-level diligence. Tell us your capital and horizon, and we&rsquo;ll bring you a plan.
          </p>
          <ButtonLink href="/contact" variant="gold" size="lg" className="mt-8">
            Speak to an investment advisor
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
