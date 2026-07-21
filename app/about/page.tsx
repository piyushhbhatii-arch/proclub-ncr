import type { Metadata } from "next";
import Image from "next/image";
import { Compass, HandHeart, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { ButtonLink } from "@/components/ui/Button";
import { trustMetrics } from "@/content/marketing";
import { getTeam } from "@/lib/store.server";

export const metadata: Metadata = {
  title: "About Pro Club NCR — Greater Noida Real Estate Advisors",
  description:
    "For fourteen years, Pro Club NCR has helped families, NRIs and investors buy well in Greater Noida — with honest advice, verified inventory and end-to-end support.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Honesty over the sale",
    body: "We will talk you out of a bad buy. A single deal is never worth a client's trust — and trust is the only thing that compounds in this business.",
  },
  {
    icon: Compass,
    title: "Local, to the street",
    body: "Fourteen years walking Greater Noida sector by sector means we know which block floods, which road is widening, and which plot is worth the premium.",
  },
  {
    icon: HandHeart,
    title: "With you past the registry",
    body: "Loan, diligence, handover, and the small problems that surface after — we stay until you're settled, not just until the cheque clears.",
  },
];

const timeline = [
  { year: "2012", text: "Pro Club NCR opens its first desk in Greater Noida, focused on independent houses." },
  { year: "2016", text: "Expands into plots and commercial as the Greek sectors mature." },
  { year: "2019", text: "Launches a dedicated NRI desk for overseas buyers." },
  { year: "2021", text: "Builds a land-advisory practice ahead of the Jewar airport announcement." },
  { year: "2024", text: "Crosses 1,800 transactions and a 4.9★ rating across 640+ reviews." },
];

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="We don't sell houses. We settle families."
        lede="Pro Club NCR is a Greater Noida real estate consultancy built on one unfashionable idea: that the right advice matters more than the quick close."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="bg-background py-16 sm:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md">
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1400&auto=format&fit=crop"
                alt="Pro Club NCR advisors"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="Since 2012" title="Built in Greater Noida, for Greater Noida" />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                We started with a simple frustration: buyers in Greater Noida were being sold to, not advised. Listings were
                inflated, papers went unchecked, and the moment a deal closed, the agent vanished.
              </p>
              <p>
                So we built the opposite. We show fewer, better properties. We verify every title before you fall in love. We
                tell you when a price is wrong — even when it costs us the deal. And we stay long after the registry, because a
                home is a beginning, not a transaction.
              </p>
              <p>
                Fourteen years later, most of our business comes from families sending their friends and relatives. That, more
                than any award, is the number we&rsquo;re proud of.
              </p>
            </div>
            <ButtonLink href="/contact" variant="primary" className="mt-8">
              Meet the team
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="bg-charcoal py-16 text-[#f7f4ef]">
        <Container>
          <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {trustMetrics.map((m) => (
              <div key={m.label} className="text-center">
                <div className="font-serif text-[clamp(2.4rem,5vw,4rem)] text-gold-soft">
                  <Counter value={m.value} suffix={m.suffix} decimals={(m as { decimals?: number }).decimals ?? 0} />
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/60">{m.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-background py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="What We Stand For" title="Three things we refuse to compromise" align="center" className="mx-auto" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="rounded-md border border-border bg-surface p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-tint text-gold">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-foreground">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="bg-surface-2 py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="The Journey" title="Fourteen years, one standard" />
          <div className="mt-12 space-y-0">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.05} className="flex gap-6 border-l border-border pb-8 pl-6 last:pb-0">
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-gold bg-background" />
                  <span className="font-serif text-2xl text-gold">{t.year}</span>
                  <p className="mt-1 max-w-lg text-sm text-muted">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="bg-background py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="The People" title="Advisors, not salespeople" align="center" className="mx-auto" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.role} delay={i * 0.06} className="rounded-md border border-border bg-surface p-6 text-center">
                <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-tint font-serif text-2xl text-gold">
                  {member.initials}
                </span>
                <h3 className="mt-5 font-serif text-xl text-foreground">{member.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-wide text-gold">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
