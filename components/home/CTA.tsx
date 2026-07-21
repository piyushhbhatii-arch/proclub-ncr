import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsApp } from "@/components/ui/BrandIcons";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-[#f7f4ef] sm:py-32">
      <Image
        src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/70" />
      <Container className="relative text-center">
        <span className="eyebrow text-gold-soft">Let&rsquo;s Begin</span>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02]">
          Your next address deserves a proper conversation
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-white/70">
          Tell us what you&rsquo;re looking for — a family home, an investment, land for your business — and we&rsquo;ll
          bring you a shortlist worth your time. No pressure, no spam. Just honest advice.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact" variant="gold" size="lg">
            Book a Private Consultation <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <a
            href={whatsappLink(site.whatsapp, "Hello Pro Club NCR, I'd like to discuss a property requirement.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-sm border border-white/25 px-9 text-[0.95rem] font-semibold text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
          >
            <WhatsApp className="h-5 w-5" /> WhatsApp Us
          </a>
        </div>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-8 inline-flex items-center gap-2 text-sm text-white/60 hover:text-gold">
          <Phone className="h-4 w-4" /> Or call {site.phone}
        </a>
      </Container>
    </section>
  );
}
