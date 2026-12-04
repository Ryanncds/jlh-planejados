"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

interface ScrollDepthFrameProps {
  children: ReactNode;
  className?: string;
  shift?: number;
}

export function ScrollDepthFrame({
  children,
  className = "",
  shift = 12,
}: ScrollDepthFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-shift, shift]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [1.06, 1.01]
  );

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ y, scale }}
        className="relative jlh-full-gpu"
      >
        {children}
      </motion.div>
    </div>
  );
}
