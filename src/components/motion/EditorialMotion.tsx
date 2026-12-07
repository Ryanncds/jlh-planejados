"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_PHOTO, EASE_SOFT_CLOSE, PHOTO_SCALE_FROM } from "@/lib/motion";
import { useViewportMode } from "@/lib/useViewportMode";

interface MaskTextProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Bloco tipográfico com wrapper protegido contra corte horizontal (animado via useEditorialReveal no desktop). */
export function MaskText({ as = "span", className, children }: MaskTextProps) {
  return createElement(
    as,
    { className },
    <span data-mask-wrap="" className="jlh-mask-wrap">
      <span data-mask-line="" className="block pb-1 will-change-transform">
        {children}
      </span>
    </span>
  );
}

/** Revelação tipográfica por máscara para blocos client com Motion soft-close. */
export function MobileMaskText({
  as = "span",
  className,
  children,
}: MaskTextProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return createElement(as, { className }, children);
  }

  return createElement(
    as,
    { className },
    <span className="jlh-mask-wrap">
      <motion.span
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: EASE_SOFT_CLOSE }}
        className="block pb-1 will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Filete hairline de 1px que se desenha da esquerda. */
export function HairlineRule({ className = "bg-[#1C1916]/12" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-rule=""
      className={`block h-px w-full origin-left ${className}`}
    />
  );
}

interface PhotoRevealProps {
  className?: string;
  delay?: number;
  as?: "div" | "span";
  children: ReactNode;
}

/**
 * Revelação fotográfica limpa: scale(1.06 -> 1.0) em 0.9s (power2.out) no desktop;
 * no mobile renderiza imediato para fluidez nos carrosséis horizontais.
 */
export function PhotoReveal({
  className = "jlh-full-gpu",
  delay = 0,
  as = "div",
  children,
}: PhotoRevealProps) {
  const reduced = useReducedMotion();
  const viewportMode = useViewportMode();

  if (reduced || viewportMode !== "desktop") {
    return as === "span" ? (
      <span className={`block ${className}`}>{children}</span>
    ) : (
      <div className={className}>{children}</div>
    );
  }

  if (as === "span") {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block h-full w-full will-change-transform"
          initial={{ scale: PHOTO_SCALE_FROM }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.9, delay, ease: EASE_PHOTO }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="h-full w-full will-change-transform"
        initial={{ scale: PHOTO_SCALE_FROM }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, delay, ease: EASE_PHOTO }}
      >
        {children}
      </motion.div>
    </div>
  );
}
