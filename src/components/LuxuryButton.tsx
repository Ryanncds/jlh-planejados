"use client";

import {
  useEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { IconArrowDownRight, IconArrowRight } from "@/components/SiteIcons";

export type LuxuryButtonVariant = "primary" | "champagne" | "glass" | "light";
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
  showOrb?: boolean;
  pulseSweep?: boolean;
  magnetic?: boolean;
}

const VARIANT_CLASSES: Record<LuxuryButtonVariant, string> = {
  primary:
    "bg-[#F5F2EB] text-[#141210] border border-[#F5F2EB]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_12px_30px_rgba(0,0,0,0.28)] hover:bg-[#FAF8F4]",
  champagne:
    "bg-gradient-to-b from-[#E8DFD1] to-[#D5BE9E] text-[#141210] border border-[#F5F2EB]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_14px_32px_rgba(0,0,0,0.34)]",
  glass:
    "luxury-btn--glass bg-[#141210]/45 backdrop-blur-xl border border-[#F5F2EB]/18 text-[#F5F2EB] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_24px_rgba(0,0,0,0.24)] hover:border-[#C5A47E]/55 hover:bg-[#141210]/65",
  light:
    "luxury-btn--light bg-[#141210] text-[#F5F2EB] border border-[#141210] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_28px_rgba(20,18,16,0.18)]",
};

const ORB_VARIANT_CLASSES: Record<LuxuryButtonVariant, string> = {
  primary: "bg-[#141210] text-[#F5F2EB]",
  champagne: "bg-[#141210] text-[#F5F2EB]",
  glass: "bg-[#F5F2EB]/10 border border-[#F5F2EB]/16 text-[#C5A47E]",
  light: "bg-[#F5F2EB] text-[#141210]",
};

const SIZE_WITH_ORB_CLASSES: Record<LuxuryButtonSize, string> = {
  sm: "min-h-[44px] pl-4 pr-1.5 py-1.5 text-[0.8125rem] gap-2.5",
  md: "min-h-[52px] pl-4 sm:pl-5 pr-1.5 py-1.5 text-[0.84rem] sm:text-[0.875rem] gap-2.5 sm:gap-3",
  lg: "min-h-[54px] pl-4 sm:pl-6 pr-1.5 sm:pr-2 py-2 text-[0.84rem] sm:text-[0.9375rem] gap-2.5 sm:gap-3.5",
};

const SIZE_PLAIN_CLASSES: Record<LuxuryButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2 text-[0.8125rem] gap-2",
  md: "min-h-[52px] px-4 py-2 text-[0.84rem] sm:text-[0.875rem] gap-2",
  lg: "min-h-[54px] px-6 py-2.5 text-[0.9375rem] gap-2.5",
};

const ORB_SIZE_CLASSES: Record<LuxuryButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-9 w-9",
  lg: "h-9 w-9",
};

const TAP_TRANSITION = { type: "spring" as const, stiffness: 420, damping: 28 };
const MAGNET_SPRING = { stiffness: 260, damping: 24, mass: 0.5 };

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
  showOrb,
  pulseSweep = false,
  magnetic = true,
}: LuxuryButtonProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const canMagnetRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, MAGNET_SPRING);
  const springY = useSpring(rawY, MAGNET_SPRING);

  useEffect(() => {
    if (!magnetic || reducedMotion) {
      canMagnetRef.current = false;
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      canMagnetRef.current = mq.matches;
      if (!mq.matches) {
        rawX.set(0);
        rawY.set(0);
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [magnetic, reducedMotion, rawX, rawY]);

  const handlePointerMove = (
    event: PointerEvent<HTMLAnchorElement | HTMLButtonElement>
  ) => {
    if (!canMagnetRef.current || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const relX =
      (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY =
      (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    rawX.set(Math.max(-3, Math.min(3, relX * 3)));
    rawY.set(Math.max(-3, Math.min(3, relY * 3)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const resolvedShowOrb = showOrb ?? variant !== "glass";
  const hasOrb = resolvedShowOrb && icon !== "none";

  const composedClasses = [
    "luxury-btn inline-flex max-w-full items-center rounded-full font-sans font-medium tracking-[-0.01em] whitespace-nowrap select-none cursor-pointer transition-colors duration-200",
    pulseSweep ? "luxury-btn--pulse" : "",
    hasOrb ? "justify-between" : "justify-center",
    hasOrb ? SIZE_WITH_ORB_CLASSES[size] : SIZE_PLAIN_CLASSES[size],
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const isDiag = icon === "arrow-down-right";
  const IconComp = isDiag ? IconArrowDownRight : IconArrowRight;
  const outClass = isDiag ? "luxury-arrow-diag-out" : "luxury-arrow-out";
  const inClass = isDiag ? "luxury-arrow-diag-in" : "luxury-arrow-in";

  const arrowSwap =
    icon === "none" ? null : (
      <span
        aria-hidden="true"
        className="relative inline-flex h-4 w-4 items-center justify-center overflow-hidden"
      >
        <IconComp
          className={`${outClass} absolute inset-0 m-auto h-4 w-4 shrink-0`}
        />
        <IconComp
          className={`${inClass} absolute inset-0 m-auto h-4 w-4 shrink-0`}
        />
      </span>
    );

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex min-w-0 items-center gap-2 truncate">
        {children}
      </span>
      {arrowSwap &&
        (hasOrb ? (
          <span
            aria-hidden="true"
            className={`relative z-10 inline-flex shrink-0 items-center justify-center rounded-full ${ORB_SIZE_CLASSES[size]} ${ORB_VARIANT_CLASSES[variant]}`}
          >
            {arrowSwap}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className={`relative z-10 inline-flex shrink-0 items-center justify-center ${
              variant === "glass" ? "text-[#C5A47E]" : ""
            }`}
          >
            {arrowSwap}
          </span>
        ))}
    </>
  );

  const motionStyle =
    magnetic && !reducedMotion ? { x: springX, y: springY } : undefined;

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileTap={reducedMotion ? undefined : { scale: 0.965 }}
        transition={TAP_TRANSITION}
        style={motionStyle}
        className={composedClasses}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={reducedMotion ? undefined : { scale: 0.965 }}
      transition={TAP_TRANSITION}
      style={motionStyle}
      className={composedClasses}
    >
      {innerContent}
    </motion.button>
  );
}
