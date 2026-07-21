import { Award, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { awards } from "@/content/marketing";
import { site } from "@/lib/site";

export default function Awards() {
  return (
    <section className="bg-surface-2 py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Google rating card */}
          <Reveal>
            <div className="rounded-md border border-border bg-surface p-8 text-center shadow-[var(--shadow-soft)]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-tint">
                <span className="font-serif text-2xl text-gold">G</span>
              </div>
              <p className="mt-5 font-serif text-6xl text-foreground">{site.stats.googleRating}</p>
              <div className="mt-2 flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-3 text-sm text-muted">
                Rated by <span className="font-semibold text-foreground">{site.stats.googleReviews}+</span> verified
                Google reviews
              </p>
            </div>
          </Reveal>

          {/* Awards list */}
          <div>
            <span className="eyebrow inline-flex items-center gap-3">
              <span className="h-px w-8 bg-gold" /> Recognition
            </span>
            <h2 className="mt-5 font-serif text-[clamp(1.8rem,3.6vw,3rem)] leading-tight text-foreground">
              Honoured for how we work, not just what we sell
            </h2>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {awards.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.06} className="flex items-center gap-5 py-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-tint text-gold">
                    <Award className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-sans text-[15px] font-semibold text-foreground">{a.title}</p>
                    <p className="text-xs text-muted">{a.org}</p>
                  </div>
                  <span className="font-serif text-xl text-muted-2">{a.year}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
