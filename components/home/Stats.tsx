import Container from "@/components/ui/Container";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { trustMetrics } from "@/content/marketing";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 text-[#f7f4ef] sm:py-24">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <Container className="relative">
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {trustMetrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="text-center">
              <div className="font-serif text-[clamp(2.6rem,6vw,4.4rem)] leading-none text-gold-soft">
                <Counter value={m.value} suffix={m.suffix} decimals={(m as { decimals?: number }).decimals ?? 0} />
              </div>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/60">{m.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
