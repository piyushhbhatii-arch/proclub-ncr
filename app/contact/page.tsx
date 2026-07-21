import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import LazyMap from "@/components/ui/LazyMap";
import ContactForm from "@/components/forms/ContactForm";
import { WhatsApp } from "@/components/ui/BrandIcons";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Pro Club NCR — Greater Noida Real Estate",
  description:
    "Talk to Pro Club NCR about property in Greater Noida. Call, WhatsApp, email or visit our Alpha 1 office. We respond within one business day.",
};

export default function ContactPage() {
  const contactMethods = [
    { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: WhatsApp, label: "WhatsApp", value: site.whatsapp, href: whatsappLink(site.whatsapp, "Hello Pro Club NCR!") },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <>
      <PageHero
        eyebrow="Let's Talk"
        title="A proper conversation about your next address"
        lede="Call, message, or drop by our Alpha 1 office. No call-centre scripts — just honest, local advice."
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-background py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Left: details */}
          <div>
            <h2 className="font-serif text-3xl text-foreground">Reach us directly</h2>
            <p className="mt-3 max-w-md text-muted">
              The fastest way to get answers is to call or WhatsApp. For detailed requirements, use the form and we&rsquo;ll
              prepare a shortlist before we call you back.
            </p>

            <div className="mt-8 space-y-3">
              {contactMethods.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target={m.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-md border border-border bg-surface p-4 transition-colors hover:border-gold"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-tint text-gold">
                    <m.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted">{m.label}</span>
                    <span className="block font-semibold text-foreground group-hover:text-gold">{m.value}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-surface p-5">
                <MapPin className="h-5 w-5 text-gold" />
                <p className="mt-3 text-sm font-semibold text-foreground">Office</p>
                <p className="mt-1 text-sm text-muted">
                  {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.state} — {site.address.pincode}
                </p>
              </div>
              <div className="rounded-md border border-border bg-surface p-5">
                <Clock className="h-5 w-5 text-gold" />
                <p className="mt-3 text-sm font-semibold text-foreground">Business hours</p>
                {site.hours.map((h) => (
                  <p key={h.days} className="mt-1 text-sm text-muted">
                    {h.days}: <span className="text-foreground">{h.time}</span>
                  </p>
                ))}
              </div>
            </div>

            <LazyMap query={site.mapQuery} label="our office" className="mt-6 h-72" />
          </div>

          {/* Right: form */}
          <div className="rounded-md border border-border bg-surface-2 p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-foreground">Send an enquiry</h2>
            <p className="mt-2 text-sm text-muted">We reply within one business day.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
