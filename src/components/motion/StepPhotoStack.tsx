"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { EASE_PHOTO, EASE_STATE } from "@/lib/motion";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

interface StepMedia {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface StepPhotoStackProps {
  steps: ReadonlyArray<{ number: string; media: StepMedia }>;
  activeIndex: number;
  sizes: string;
}

/**
 * Pilha de fotos pré-montadas: crossfade sobreposto suave (320ms) + acomodação óptica
 * sem estado vazio ou piscar entre etapas.
 */
export function StepPhotoStack({ steps, activeIndex, sizes }: StepPhotoStackProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const [prevActive, setPrevActive] = useState(activeIndex);
  const [trail, setTrail] = useState<number[]>([]);

  if (prevActive !== activeIndex) {
    setPrevActive(activeIndex);
    setTrail((current) =>
      current.includes(prevActive) ? current : [...current, prevActive]
    );
  }

  return (
    <>
      {steps.map((step, idx) => {
        if (!mounted && idx !== activeIndex) return null;
        const isActive = idx === activeIndex;
        const isShown = isActive || trail.includes(idx);

        return (
          <motion.div
            key={step.number}
            initial={false}
            animate={{
              opacity: isShown ? 1 : 0,
              scale: isActive || isShown ? 1 : 1.05,
            }}
            transition={
              isActive
                ? {
                    opacity: { duration: 0.32, ease: EASE_STATE },
                    scale: { duration: 0.85, ease: EASE_PHOTO },
                  }
                : { duration: 0 }
            }
            onAnimationComplete={() => {
              if (isActive) setTrail([]);
            }}
            aria-hidden={!isActive}
            className={`absolute inset-0 will-change-transform ${
              isActive ? "z-20" : isShown ? "z-10 pointer-events-none" : "z-0 pointer-events-none"
            }`}
          >
            <Image
              src={step.media.src}
              alt={step.media.alt}
              fill
              loading="lazy"
              sizes={sizes}
              style={{ objectPosition: step.media.objectPosition || "50% 50%" }}
              className="object-cover"
            />
          </motion.div>
        );
      })}
    </>
  );
}
