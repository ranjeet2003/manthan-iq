"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Vertical offset in px */
  y?: number;
  as?: "div" | "li" | "section";
}

/**
 * Subtle fade-up when an element scrolls into view (once).
 * Uses LazyMotion + `m` to keep the animation bundle small, and renders
 * content statically for users who prefer reduced motion.
 * Do NOT wrap above-the-fold / LCP content with this.
 */
export function Reveal({ children, className, delay = 0, y = 18, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = m[as];

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <Component
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Component>
    </LazyMotion>
  );
}
