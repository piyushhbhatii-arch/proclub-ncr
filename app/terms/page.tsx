import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import LegalContent, { type LegalSection } from "@/components/ui/LegalContent";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing your use of the Pro Club NCR website and services.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Acceptance of terms",
    body: [
      `By using this website, you agree to these terms. If you do not agree, please do not use the site. These terms are governed by the laws of India, with jurisdiction in the courts of Gautam Buddh Nagar, Uttar Pradesh.`,
    ],
  },
  {
    heading: "2. Information is indicative",
    body: [
      "Property details, prices, areas, images and availability shown on this website are indicative and provided in good faith. They may change without notice and do not constitute an offer or a binding contract.",
      "Prices are subject to change, and all transactions are subject to final documentation, verification and the seller's terms. Always verify particulars independently before making a decision.",
    ],
  },
  {
    heading: "3. Our role",
    body: [
      "Pro Club NCR acts as a real estate consultant and facilitator. We are not the owner of the properties listed unless expressly stated. We assist with search, diligence and coordination, but the final transaction is between you and the property owner.",
    ],
  },
  {
    heading: "4. No investment guarantee",
    body: [
      "Any views on investment potential, appreciation or rental yield are informed opinions, not guarantees. Real estate carries risk, and past performance does not assure future results. We are not licensed investment advisors and nothing here is personalised financial advice.",
    ],
  },
  {
    heading: "5. Intellectual property",
    body: [
      "The content, design, branding and copy on this website are the property of Pro Club NCR and may not be reproduced without permission. Photographs are used for illustrative purposes.",
    ],
  },
  {
    heading: "6. Third-party links",
    body: [
      "This site may link to third-party services such as WhatsApp and Google Maps. We are not responsible for the content or practices of those services.",
    ],
  },
  {
    heading: "7. Contact",
    body: [`Questions about these terms? Reach us at ${site.email} or ${site.phone}.`],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        lede="The ground rules for using this site and working with us."
        crumbs={[{ label: "Terms" }]}
      />
      <section className="bg-background py-16">
        <Container>
          <LegalContent sections={sections} updated="July 2026" />
        </Container>
      </section>
    </>
  );
}
