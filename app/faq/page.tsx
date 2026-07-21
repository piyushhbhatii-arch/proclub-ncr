import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { faqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about buying, investing and NRI purchases in Greater Noida — brokerage, verification, legal diligence, home loans and site visits.",
};

const categories = Array.from(new Set(faqs.map((f) => f.category)));

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Good Questions"
        title="Everything you wanted to ask"
        lede="Straight answers on buying, investing, NRI purchases, legalities and finance. Still curious? We're a call away."
        image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "FAQ" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-4xl">
          {categories.map((cat) => (
            <div key={cat} className="mb-10">
              <h2 className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-gold">{cat}</h2>
              <Accordion items={faqs.filter((f) => f.category === cat)} />
            </div>
          ))}
          <div className="mt-6 rounded-md border border-border bg-surface-2 p-8 text-center">
            <h2 className="font-serif text-2xl text-foreground">Didn&rsquo;t find your answer?</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">Ask us anything — we reply within a business day.</p>
            <ButtonLink href="/contact" variant="primary" className="mt-6">
              Ask a question
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
