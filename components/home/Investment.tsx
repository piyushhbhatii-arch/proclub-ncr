import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowUpRight } from "lucide-react";

const drivers = [
  { k: "Noida International Airport", v: "Jewar — Asia's largest planned airport" },
  { k: "Film City & Media Hub", v: "1,000-acre entertainment township" },
  { k: "Dedicated Freight Corridors", v: "Eastern & Western DFC junction" },
  { k: "Aqua Line Metro", v: "Direct link to Noida & Delhi" },
];

export default function Investment() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-[#f7f4ef] sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="eyebrow text-gold-soft">Investment Opportunities</span>
            <h2 className="mt-5 font-serif text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05]">
              Buy where the map is being redrawn
            </h2>
            <p className="mt-5 max-w-lg text-white/70">
              Few places in India are being reshaped as fast as Greater Noida. The airport, film city and freight
              corridors are pulling capital, jobs and infrastructure into a single belt — and land here is
              re-rating accordingly. We help you enter with clean title and clear eyes.
            </p>

            <div className="mt-9 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2">
              {drivers.map((d) => (
                <div key={d.k} className="bg-charcoal p-5">
                  <p className="font-serif text-lg text-gold-soft">{d.k}</p>
                  <p className="mt-1 text-xs text-white/60">{d.v}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/investment" variant="gold" size="lg">
                See investment picks <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/tools/emi-calculator" variant="outline" size="lg" className="border-white/25 text-white hover:border-gold hover:text-gold">
                EMI Calculator
              </ButtonLink>
            </div>
          </div>

          <Reveal direction="left">
            <div className="relative aspect-square overflow-hidden rounded-md">
              <Image
                src="https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1400&auto=format&fit=crop"
                alt="Greater Noida's growth corridor from above"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
