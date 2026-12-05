"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useViewportMode } from "@/lib/useViewportMode";

interface ScrollDepthFrameProps {
  children: ReactNode;
  className?: string;
  shift?: number;
}

function DesktopScrollDepthFrame({
  children,
  className = "",
  shift = 12,
}: ScrollDepthFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-shift, shift]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.01]);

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
}: ScrollDepthFrameProps) {
  const viewportMode = useViewportMode();
  const prefersReduced = useReducedMotion() ?? false;

  if (viewportMode !== "desktop" || prefersReduced) {
    return (
      <div className={`relative overflow-hidden ${className}`}>{children}</div>
    );
  }

  return (
    <DesktopScrollDepthFrame className={className} shift={shift}>
      {children}
    </DesktopScrollDepthFrame>
  );
}
