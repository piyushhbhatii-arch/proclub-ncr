import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import LegalContent, { type LegalSection } from "@/components/ui/LegalContent";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Pro Club NCR collects, uses and protects your personal information.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Who we are",
    body: [
      `${site.legalName} ("Pro Club NCR", "we", "us") is a real estate consultancy operating in Greater Noida, Uttar Pradesh. This policy explains how we handle the information you share with us through this website, WhatsApp, phone and email.`,
    ],
  },
  {
    heading: "2. Information we collect",
    body: [
      "We collect only what we need to help you: your name and contact details (phone, email), your property requirements and budget, and any messages you send us through our forms, WhatsApp or email.",
      "We do not ask for, or store, financial credentials, passwords, card numbers or government ID numbers through this website.",
    ],
  },
  {
    heading: "3. How we use it",
    body: [
      "We use your information solely to respond to your enquiry, share relevant property options, arrange site visits, and keep you updated on opportunities you have asked about.",
      "We will never sell your data. We do not share it with third parties except where strictly necessary to serve you (for example, a bank you have asked us to arrange a loan with), and always with your knowledge.",
    ],
  },
  {
    heading: "4. WhatsApp and third-party services",
    body: [
      "Our enquiry forms may open WhatsApp to send us your message. Communication over WhatsApp is governed by WhatsApp's own privacy terms. Map previews are loaded from Google Maps only when you choose to load them.",
    ],
  },
  {
    heading: "5. Cookies and analytics",
    body: [
      "This website uses minimal, essential functionality only. We do not run intrusive advertising trackers. Any analytics we use are limited to understanding aggregate site usage and improving your experience.",
    ],
  },
  {
    heading: "6. Data retention and your rights",
    body: [
      "We keep your enquiry details only as long as needed to serve you and for reasonable follow-up. You may ask us at any time to update or delete your information.",
      `To exercise any of these rights, contact us at ${site.email} or ${site.phone}.`,
    ],
  },
  {
    heading: "7. Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be available on this page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lede="Your trust matters more than your data. Here's exactly how we handle it."
        crumbs={[{ label: "Privacy" }]}
      />
      <section className="bg-background py-16">
        <Container>
          <LegalContent sections={sections} updated="July 2026" />
        </Container>
      </section>
    </>
  );
}
