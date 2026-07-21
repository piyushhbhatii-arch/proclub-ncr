import type { Metadata } from "next";
import { ArrowUpRight, HeartHandshake, LineChart, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers at Pro Club NCR",
  description:
    "Join Pro Club NCR — a Greater Noida real estate consultancy built on honest advice. Explore roles in sales advisory, investment research and client relations.",
};

const perks = [
  { icon: HeartHandshake, title: "Advise, don't push", body: "We're measured on client trust and repeat business, not on pressure tactics. You'll build a reputation you're proud of." },
  { icon: LineChart, title: "Real earning upside", body: "Transparent, uncapped incentives on a premium inventory in one of India's fastest-growing markets." },
  { icon: Users, title: "Learn the whole deal", body: "From title diligence to loans to registry — you'll understand every part of a transaction, not just the pitch." },
];

const roles = [
  { title: "Senior Property Advisor", type: "Full-time · Greater Noida", desc: "Guide buyers and investors across independent houses, plots and commercial. 3+ years in NCR real estate preferred." },
  { title: "Investment Research Associate", type: "Full-time · Greater Noida", desc: "Track the Yamuna Expressway, airport and metro corridors; build parcel-level intelligence for our advisory desk." },
  { title: "Client Relations Executive", type: "Full-time · Greater Noida", desc: "Own the client journey from first enquiry to post-handover. Warm, organised and genuinely helpful." },
  { title: "NRI Desk Specialist", type: "Full-time · Greater Noida", desc: "Support overseas buyers through remote diligence, POA and registry. Strong communication a must." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build a career on trust, not pressure"
        lede="We're always looking for people who'd rather do right by a client than close at any cost. If that's you, let's talk."
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Careers" }]}
      />

      <section className="bg-background py-16">
        <Container>
          <SectionHeading eyebrow="Why Pro Club NCR" title="A different kind of real estate job" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="rounded-md border border-border bg-surface p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-tint text-gold">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-foreground">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-2 py-16">
        <Container>
          <SectionHeading eyebrow="Open Roles" title="Where you could fit" />
          <div className="mt-10 divide-y divide-border border-y border-border">
            {roles.map((r) => (
              <a
                key={r.title}
                href={`mailto:${site.email}?subject=Application: ${encodeURIComponent(r.title)}`}
                className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-gold">{r.title}</h3>
                  <p className="mt-1 text-xs uppercase tracking-wide text-gold">{r.type}</p>
                  <p className="mt-2 max-w-2xl text-sm text-muted">{r.desc}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-gold">
                  Apply <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Don&rsquo;t see your role? Write to us anyway at{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-gold hover:text-gold-soft">
              {site.email}
            </a>
            . Good people find a place here.
          </p>
        </Container>
      </section>
    </>
  );
}
