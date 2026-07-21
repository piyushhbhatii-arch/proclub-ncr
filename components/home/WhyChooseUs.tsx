import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { whyChooseUs, trustPillars } from "@/content/marketing";
import { Check } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image collage */}
          <Reveal direction="right">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1400&auto=format&fit=crop"
                  alt="A Pro Club NCR advisor with clients"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 hidden w-56 rounded-md glass p-5 shadow-[var(--shadow-lift)] sm:block">
                <p className="font-serif text-4xl text-gold">4.9★</p>
                <p className="mt-1 text-sm text-muted">Rated across 640+ Google reviews by families like yours.</p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <SectionHeading
              eyebrow="Why Pro Club NCR"
              title="An advisor first. A broker second."
              lede="For fourteen years we've built one thing in Greater Noida — trust. Here's how we protect it, deal after deal."
            />

            <div className="mt-9 space-y-6">
              {whyChooseUs.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.08} className="flex gap-4">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-tint text-gold">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-6">
              {trustPillars.map((p) => (
                <span key={p} className="text-xs font-medium text-muted">
                  <span className="mr-1.5 text-gold">◆</span>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
