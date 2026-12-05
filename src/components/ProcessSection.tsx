"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HairlineRule, MaskText } from "@/components/motion/EditorialMotion";
import { StepPhotoStack } from "@/components/motion/StepPhotoStack";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO, SPRING_LAYOUT } from "@/lib/motion";
import { useEditorialReveal } from "@/lib/useEditorialReveal";

const { process: proc, contact } = jlhContent;

const STEP_SPRING = SPRING_LAYOUT;

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialReveal(sectionRef, "desktop");

  const activeStep = proc.steps[activeIndex];
  const progressRatio = (activeIndex + 1) / proc.steps.length;

  return (
    <section
      ref={sectionRef}
      id={proc.id}
      className="relative z-20 surface-light-ambient text-ink"
    >
      <HairlineRule className="bg-[#141210]/10" />
      <div className="container-arch section-y grid-arch gap-y-7 lg:gap-y-10 items-start">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
          <MaskText as="h2" className="type-h2 max-w-[14ch] text-ink">
            {proc.title}
          </MaskText>
          <MaskText as="p" className="type-body mt-4 max-w-[40ch] text-muted">
            {proc.description}
          </MaskText>

          <div className="mt-8 hidden lg:block">
            <div className="h-[3px] w-full rounded-full bg-black/10 overflow-hidden">
              <motion.div
                className="h-full w-full origin-left rounded-full bg-[#141210]"
                animate={{ scaleX: progressRatio }}
                transition={STEP_SPRING}
              />
            </div>

            <div className="jlh-photo-grade mt-5 relative aspect-[16/10] w-full bg-surface">
              <StepPhotoStack
                steps={proc.steps}
                activeIndex={activeIndex}
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-4">
              <div className="overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeStep.number}
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-105%" }}
                    transition={{ duration: 0.45, ease: EASE_EXPO }}
                    className="block font-display font-semibold text-[clamp(2.75rem,4.5vw,3.75rem)] leading-[0.9] tracking-[-0.04em] tabular-nums text-ink"
                  >
                    {activeStep.number}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="overflow-hidden pb-[0.1em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeStep.title}
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-105%" }}
                    transition={{ duration: 0.45, ease: EASE_EXPO }}
                    className="block font-display font-semibold text-xl leading-tight tracking-[-0.02em] text-ink"
                  >
                    {activeStep.title}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:pl-[clamp(0rem,3vw,3rem)]">
          <ol className="m-0 list-none p-0 flex flex-col gap-3">
            {proc.steps.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li
                  key={step.number}
                  className={`relative rounded-[6px] border transition-all duration-300 ${
                    isActive
                      ? "border-[#C5A47E]/45 bg-[#EAE4D8]/55"
                      : "border-[#141210]/10 bg-transparent hover:bg-[#EAE4D8]/35"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="process-active-bar"
                      transition={STEP_SPRING}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full bg-[#141210] z-20"
                    />
                  )}

                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => {
                      if (
                        typeof window !== "undefined" &&
                        window.innerWidth >= 1024 &&
                        window.matchMedia("(hover: hover) and (pointer: fine)")
                          .matches
                      ) {
                        setActiveIndex(idx);
                      }
                    }}
                    className="group jlh-step-btn"
                  >
                    <div className="flex items-center justify-between gap-4 sm:gap-6">
                      <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                        <span
                          className={`type-label tabular-nums shrink-0 transition-colors duration-200 ${
                            isActive
                              ? "text-[#141210]"
                              : "text-muted group-hover:text-ink"
                          }`}
                        >
                          {step.number}
                        </span>
                        <h3 className={`jlh-step-h3 ${isActive ? "jlh-step-h3--on" : ""}`}>
                          {step.title}
                        </h3>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border transition-colors duration-200 ${
                          isActive
                            ? "border-[#141210]/25 bg-[#141210]/8"
                            : "border-black/10 bg-white/70"
                        }`}
                      >
                        <span
                          className={`block h-[1.5px] w-3 transition-colors duration-200 ${
                            isActive ? "bg-[#141210]" : "bg-muted group-hover:bg-ink"
                          }`}
                        />
                        <span
                          className={`absolute h-3 w-[1.5px] transition-transform duration-300 ease-out ${
                            isActive
                              ? "scale-y-0 bg-[#141210]"
                              : "scale-y-100 bg-muted group-hover:bg-ink"
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{ height: isActive ? "auto" : 0 }}
                    transition={{ duration: 0.55, ease: EASE_EXPO }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="pb-6 px-5 sm:px-6">
                      <p className="type-body text-muted">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>

          <HairlineRule className="mt-2 bg-[#1C1916]/10" />
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="type-label text-muted">
              Atendimento em {jlhContent.brand.region}
            </span>

            <LuxuryButton
              variant="light"
              size="md"
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "process" })}
              className="w-full sm:w-fit"
            >
              Falar no WhatsApp
            </LuxuryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
