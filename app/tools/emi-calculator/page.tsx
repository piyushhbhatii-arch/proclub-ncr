import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import EmiCalculator from "@/components/tools/EmiCalculator";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "EMI Calculator — Home Loan Planner",
  description:
    "Estimate your home-loan EMI for property in Greater Noida. Adjust loan amount, interest rate and tenure to plan your purchase with Pro Club NCR.",
};

export default function EmiCalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Finance"
        title="Know your EMI before you fall in love"
        lede="A quick, honest estimate of your monthly outgo. When you're ready, we'll get you pre-approved offers from leading banks."
        image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Tools" }, { label: "EMI Calculator" }]}
      />
      <section className="bg-background py-16">
        <Container className="max-w-4xl">
          <EmiCalculator />
          <div className="mt-10 rounded-md border border-border bg-surface-2 p-8 text-center">
            <h2 className="font-serif text-2xl text-foreground">Want the real numbers?</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
              This is an estimate. Our loan desk gets you actual pre-approved rates and handles the paperwork end-to-end —
              at no cost to you.
            </p>
            <ButtonLink href="/contact" variant="gold" className="mt-6">
              Get pre-approved
            </ButtonLink>
          </div>
          <p className="mt-6 text-center text-xs text-muted-2">
            EMI figures are indicative and for planning only. Actual rates and eligibility are set by the lender.
          </p>
        </Container>
      </section>
    </>
  );
}
