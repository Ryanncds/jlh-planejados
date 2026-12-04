"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  href: string;
  target?: string;
  rel?: string;
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
  strength?: number;
  children: ReactNode;
}

export function MagneticButton({
  href,
  target,
  rel,
  className = "btn-editorial",
  onClick,
  tabIndex,
  strength = 3,
  children,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" });

        const onMove = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const rect = el.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          xTo(gsap.utils.clamp(-strength, strength, relX * strength));
          yTo(gsap.utils.clamp(-strength, strength, relY * strength));
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);

        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
          gsap.killTweensOf(el);
          gsap.set(el, { clearProps: "x,y" });
        };
      }
    );

    return () => mm.revert();
  }, [strength]);

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      tabIndex={tabIndex}
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
