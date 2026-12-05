"use client";

import type { MouseEvent, ReactNode } from "react";
import { IconArrowDownRight, IconArrowRight } from "@/components/SiteIcons";

export type LuxuryButtonVariant = "primary" | "secondary" | "navbar" | "light";
export type LuxuryButtonSize = "sm" | "md" | "lg";
export type LuxuryButtonIcon = "arrow-right" | "arrow-down-right" | "none";

interface LuxuryButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
  variant?: LuxuryButtonVariant;
  size?: LuxuryButtonSize;
  icon?: LuxuryButtonIcon;
}

const VARIANT_CLASSES: Record<LuxuryButtonVariant, string> = {
  primary:
    "bg-[#C5A47E] text-[#141210] hover:bg-[#B5926A]",
  secondary:
    "bg-transparent border border-[#F5F2EB]/25 text-[#F5F2EB] hover:border-[#F5F2EB]/75 hover:bg-[#F5F2EB]/[0.06]",
  navbar:
    "bg-[#C5A47E] text-[#141210] hover:bg-[#B5926A]",
  light:
    "bg-[#141210] text-[#F5F2EB] hover:bg-[#2A2520]",
};

const SIZE_CLASSES: Record<LuxuryButtonSize, string> = {
  sm: "h-10 px-5 text-[0.8125rem] gap-2.5",
  md: "h-12 px-4 sm:px-7 text-[0.8125rem] sm:text-sm gap-3",
  lg: "h-[52px] px-6 sm:px-7 text-sm gap-3",
};

const BASE_CLASSES =
  "group inline-flex max-w-full items-center justify-center rounded-[2px] font-sans font-medium tracking-[0.02em] whitespace-nowrap select-none cursor-pointer transition-[background-color,border-color,color,opacity,transform] duration-300 ease-out active:opacity-90 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#C5A47E] focus-visible:outline-offset-2";

export function LuxuryButton({
  href,
  target,
  rel,
  type = "button",
  onClick,
  ariaLabel,
  className = "",
  children,
  variant = "primary",
  size = "md",
  icon = "arrow-right",
}: LuxuryButtonProps) {
  const resolvedSize: LuxuryButtonSize = variant === "navbar" ? "sm" : size;

  const composedClasses = [
    BASE_CLASSES,
    SIZE_CLASSES[resolvedSize],
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const isDiag = icon === "arrow-down-right";
  const IconComp = isDiag ? IconArrowDownRight : IconArrowRight;
  const arrowDirectionClass = isDiag
    ? "jlh-btn-arrow--diag"
    : "jlh-btn-arrow--right";

  const content = (
    <>
      <span className="min-w-0 truncate">{children}</span>
      {icon !== "none" && (
        <IconComp
          className={`h-4 w-4 shrink-0 jlh-ic--fine jlh-btn-arrow ${arrowDirectionClass}`}
        />
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={composedClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      className={composedClasses}
    >
      {content}
    </button>
  );
}

export { LuxuryButton as Button };
