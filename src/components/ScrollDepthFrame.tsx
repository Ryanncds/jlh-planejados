"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useViewportMode } from "@/lib/useViewportMode";

interface ScrollDepthFrameProps {
  children: ReactNode;
  className?: string;
  shift?: number;
  as?: "div" | "span";
}

function DesktopScrollDepthFrame({
  children,
  className = "",
  shift = 12,
  as = "div",
}: ScrollDepthFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-shift, shift]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.01]);

  if (as === "span") {
    return (
      <span
        ref={containerRef as unknown as React.RefObject<HTMLSpanElement>}
        className={`block relative overflow-hidden ${className}`}
      >
        <motion.span style={{ y, scale }} className="block relative jlh-full-gpu">
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="relative jlh-full-gpu">
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollDepthFrame({
  children,
  className = "",
  shift = 12,
  as = "div",
}: ScrollDepthFrameProps) {
  const viewportMode = useViewportMode();
  const prefersReduced = useReducedMotion() ?? false;

  if (viewportMode !== "desktop" || prefersReduced) {
    return as === "span" ? (
      <span className={`block relative overflow-hidden ${className}`}>
        {children}
      </span>
    ) : (
      <div className={`relative overflow-hidden ${className}`}>{children}</div>
    );
  }

  return (
    <DesktopScrollDepthFrame className={className} shift={shift} as={as}>
      {children}
    </DesktopScrollDepthFrame>
  );
}
