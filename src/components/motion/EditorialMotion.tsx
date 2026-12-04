"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  EASE_EXPO,
  PHOTO_CLIP_HIDDEN,
  PHOTO_CLIP_SHOWN,
  PHOTO_SCALE_FROM,
} from "@/lib/motion";

interface MaskTextProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Bloco tipográfico que sobe de uma máscara overflow-hidden (animado via useEditorialReveal). */
export function MaskText({ as = "span", className, children }: MaskTextProps) {
  return createElement(
    as,
    { className },
    <span className="jlh-mask-wrap">
      <span data-mask-line="" className="block will-change-transform">
        {children}
      </span>
    </span>
  );
}

/** Revelação tipográfica por máscara para Mobile (IntersectionObserver nativo, zero bloqueio de section). */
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
        initial={{ y: "105%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9, ease: EASE_EXPO }}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Filete hairline de 1px que se desenha da esquerda (desktop). Visível de imediato no mobile. */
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
  children: ReactNode;
}

/**
 * Revelação fotográfica arquitetônica: clip-path inset + zoom-out óptico.
 * A foto nunca fica em opacity 0; só o recorte superior de 8% abre.
 */
export function PhotoReveal({
  className = "jlh-full-gpu",
  delay = 0,
  children,
}: PhotoRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const viewport = { once: true, amount: "some" as const };

  return (
    <motion.div
      className={className}
      initial={{ clipPath: PHOTO_CLIP_HIDDEN, scale: PHOTO_SCALE_FROM }}
      whileInView={{ clipPath: PHOTO_CLIP_SHOWN, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 1.1, delay, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}
