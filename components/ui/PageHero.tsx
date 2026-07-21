import Image from "next/image";
import Container from "./Container";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

/**
 * Standard inner-page hero band — dark image under the floating nav, with
 * an eyebrow, serif title, optional lede and breadcrumbs. Used site-wide.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  image = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop",
  crumbs,
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: string;
  image?: string;
  crumbs?: Crumb[];
  align?: "left" | "center";
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-charcoal pb-12 pt-36 sm:min-h-[58vh] sm:pb-16">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/40" />
      <Container className={`relative ${align === "center" ? "text-center" : ""}`}>
        {crumbs && (
          <div className={align === "center" ? "flex justify-center" : ""}>
            <Breadcrumbs items={crumbs} invert />
          </div>
        )}
        {eyebrow && <p className="eyebrow mt-6 text-gold-soft">{eyebrow}</p>}
        <h1 className={`mt-4 font-serif text-[clamp(2.4rem,5.5vw,4.6rem)] font-light leading-[1.02] text-[#f7f4ef] ${align === "center" ? "mx-auto max-w-4xl" : "max-w-4xl"}`}>
          {title}
        </h1>
        {lede && (
          <p className={`mt-5 text-lg leading-relaxed text-white/75 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
            {lede}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
