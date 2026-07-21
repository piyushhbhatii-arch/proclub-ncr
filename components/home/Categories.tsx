import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { categories } from "@/content/marketing";

export default function Categories() {
  return (
    <section className="bg-surface-2 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Explore by Category"
          title="Every kind of address, under one roof"
          lede="From family kothis to airport-corridor land, we advise across the full spectrum of Greater Noida real estate."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.slug} delay={(i % 4) * 0.06}>
              <Link
                href={cat.href}
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-md"
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/25 to-transparent" />
                <div className="relative p-5">
                  <h3 className="font-serif text-xl text-white sm:text-2xl">{cat.label}</h3>
                  <p className="mt-1 text-xs text-white/70">{cat.blurb}</p>
                  <span className="mt-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-charcoal">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
