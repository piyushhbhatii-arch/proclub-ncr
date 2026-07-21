import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const classes = [
  {
    label: "Agricultural Land",
    href: "/agricultural-land",
    copy: "Fertile, clear-title parcels along the Yamuna Expressway and airport axis — India's fastest-appreciating land corridor.",
    stat: "Airport-corridor upside",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=1400&auto=format&fit=crop",
  },
  {
    label: "Industrial Land",
    href: "/industrial-land",
    copy: "Ecotech plots and sheds plugged into the dedicated freight corridors and the Jewar cargo ecosystem.",
    stat: "Lease & built-to-suit ready",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1400&auto=format&fit=crop",
  },
  {
    label: "Commercial Spaces",
    href: "/commercial",
    copy: "Leased-income shops, offices and retail in high-footfall belts where vacancy is famously low.",
    stat: "Assured rental income",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function AssetClasses() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Beyond the Home"
          title="Where serious capital goes to work"
          lede="Greater Noida isn't only about homes. For business owners and investors, its land and commercial belts are among the most compelling in North India."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {classes.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.1}>
              <Link href={c.href} className="group relative flex h-[440px] flex-col justify-end overflow-hidden rounded-md">
                <Image
                  src={c.image}
                  alt={c.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                <div className="relative p-7">
                  <span className="eyebrow text-gold-soft">{c.stat}</span>
                  <h3 className="mt-3 font-serif text-3xl text-white">{c.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{c.copy}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-soft">
                    Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
