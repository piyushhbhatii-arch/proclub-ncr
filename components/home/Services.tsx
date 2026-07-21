import { Camera, Gem, Globe, Landmark, ScrollText, TrendingUp, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/content/marketing";

const icons: Record<string, LucideIcon> = {
  Gem,
  ScrollText,
  Landmark,
  TrendingUp,
  Globe,
  Camera,
};

export default function Services() {
  return (
    <section className="bg-surface-2 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How We Help"
          title="Everything from first viewing to final handover"
          lede="A full-service consultancy — so your only job is to choose the home. We handle the rest."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Gem;
            return (
              <Reveal
                key={service.title}
                delay={(i % 3) * 0.06}
                className="group bg-surface p-8 transition-colors duration-500 hover:bg-background"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-tint text-gold transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-foreground">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
