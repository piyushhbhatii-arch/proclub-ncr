"use client";

import { motion, type Variants } from "framer-motion";
import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 34 },
  down: { y: -34 },
  left: { x: 34 },
  right: { x: -34 },
  none: {},
};

/**
 * Scroll-triggered reveal used throughout the site. Elegant, slightly
 * heavy easing so content settles rather than pops.
 */
export default function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.8,
  once = true,
  as = "div",
}: PropsWithChildren<{
  className?: string;
  direction?: Direction;
  delay?: number;
  duration?: number;
  once?: boolean;
  as?: "div" | "section" | "span" | "li" | "article";
}>) {
  const MotionTag = motion[as];
  const variants: Variants = {
    hidden: { opacity: 0, ...offset[direction], filter: "blur(6px)" },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: { duration, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };
  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
    >
      {children}
    </MotionTag>
  );
}

/** Staggered container — pair with <Reveal> children for a cascade. */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
}: PropsWithChildren<{ className?: string; stagger?: number }>) {
  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}
