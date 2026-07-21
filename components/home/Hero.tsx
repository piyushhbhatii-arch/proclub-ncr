"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ChevronDown, Search } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

const headline = ["Address", "the", "life", "you", "have", "earned."];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop"
          alt="Luxury independent house in Greater Noida"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-transparent" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex h-full items-center">
        <Container className="pt-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="eyebrow text-gold-soft"
          >
            Greater Noida · Uttar Pradesh
          </motion.span>

          <h1 className="mt-6 max-w-4xl font-serif text-[clamp(2.8rem,7.5vw,6.5rem)] font-light leading-[0.95] text-[#f7f4ef]">
            {headline.map((word, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.5 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/75"
          >
            Independent houses, villas, plots and landmark commercial addresses across Greater Noida —
            curated, verified, and presented with the discretion they deserve.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="/properties" variant="gold" size="lg">
              View the Collection <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:border-gold hover:text-gold"
            >
              Speak to an Advisor
            </ButtonLink>
          </motion.div>

          {/* Quick search */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.45 }}
            className="mt-12 max-w-2xl"
          >
            <Link
              href="/search"
              className="glass group flex items-center justify-between gap-4 rounded-full border border-white/15 py-2 pl-6 pr-2 text-left"
            >
              <span className="flex items-center gap-3 text-sm text-white/70">
                <Search className="h-4 w-4 text-gold" />
                Search by budget, type, sector or purpose…
              </span>
              <span className="flex h-11 items-center gap-1.5 rounded-full bg-gold px-5 text-xs font-semibold text-charcoal transition-transform group-hover:scale-[1.02]">
                Advanced Search
              </span>
            </Link>
          </motion.div>
        </Container>
      </motion.div>

      {/* Scroll cue (CSS animation — keeps the frame stable for tooling) */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/50"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </motion.div>
    </section>
  );
}
