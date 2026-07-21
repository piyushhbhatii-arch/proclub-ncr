import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { faqs } from "@/content/faqs";

export default function FaqSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Good Questions"
              title="Answers, before you even ask"
              lede="The things buyers, investors and NRIs most want to know. Still curious? We're a call away."
            />
            <ButtonLink href="/faq" variant="outline" className="mt-8">
              View all FAQs
            </ButtonLink>
          </div>
          <Accordion items={faqs.slice(0, 6)} />
        </div>
      </Container>
    </section>
  );
}
