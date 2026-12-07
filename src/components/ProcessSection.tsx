"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { HairlineRule, MaskText } from "@/components/motion/EditorialMotion";
import { StepPhotoStack } from "@/components/motion/StepPhotoStack";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_STATE } from "@/lib/motion";
import { useEditorialReveal } from "@/lib/useEditorialReveal";

const { process: proc, contact } = jlhContent;

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  useEditorialReveal(sectionRef);

  const activeStep = proc.steps[activeIndex] ?? proc.steps[0];
  const progressRatio = (activeIndex + 1) / proc.steps.length;

  return (
    <section
      ref={sectionRef}
      id={proc.id}
      className="relative z-20 scroll-mt-24 surface-light-ambient text-ink"
    >
      <HairlineRule className="bg-[#141210]/10" />
      <div className="container-arch py-14 pb-20 lg:py-[var(--spacing-section-y)] grid-arch gap-y-7 lg:gap-y-10 items-start">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
          <MaskText as="h2" className="type-h2 max-w-[14ch] text-ink">
            {proc.title}
          </MaskText>
          <MaskText as="p" className="type-body mt-4 max-w-[40ch] text-muted">
            {proc.description}
          </MaskText>

          <div className="mt-6 lg:mt-8">
            <div className="h-[3px] w-full rounded-[2px] bg-black/10 overflow-hidden">
              <motion.div
                className="h-full w-full origin-left rounded-[2px] bg-[#141210]"
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.3, ease: EASE_STATE }}
              />
            </div>

            <div className="jlh-photo-grade mt-4 lg:mt-5 relative aspect-[16/10] w-full bg-surface">
              <StepPhotoStack
                steps={proc.steps}
                activeIndex={activeIndex}
                sizes="(min-width: 1024px) 38vw, 94vw"
              />
            </div>

            <div className="mt-4 lg:mt-5 hidden lg:flex items-baseline justify-between gap-4">
              <div className="overflow-hidden pb-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeStep.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_STATE }}
                    className="block font-display font-semibold text-[clamp(2.2rem,4.5vw,3.75rem)] leading-[0.96] tracking-[-0.04em] tabular-nums text-ink"
                  >
                    {activeStep.number}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="overflow-hidden pb-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeStep.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_STATE }}
                    className="block font-display font-semibold text-lg sm:text-xl leading-tight tracking-[-0.02em] text-ink text-right"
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
                  className={`relative rounded-[4px] border overflow-hidden transition-colors duration-250 ${
                    isActive
                      ? "border-[#C5A47E]/45 bg-[#EAE4D8]/55"
                      : "border-[#141210]/10 bg-transparent hover:bg-[#EAE4D8]/35"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="process-active-bar"
                      transition={{ duration: 0.28, ease: EASE_STATE }}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-3.5 bottom-3.5 w-[3px] rounded-r-[2px] bg-[#141210] z-20"
                    />
                  )}

                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`process-panel-${step.number}`}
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
                      <span className="flex items-center justify-between gap-4 sm:gap-6">
                        <span className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                          <span
                            className={`type-label tabular-nums shrink-0 transition-colors duration-200 ${
                              isActive
                                ? "text-[#141210]"
                                : "text-muted group-hover:text-ink"
                            }`}
                          >
                            {step.number}
                          </span>
                          <span className={`jlh-step-h3 ${isActive ? "jlh-step-h3--on" : ""}`}>
                            {step.title}
                          </span>
                        </span>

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
                            className={`absolute h-3 w-[1.5px] transition-transform duration-250 ease-out ${
                              isActive
                                ? "scale-y-0 bg-[#141210]"
                                : "scale-y-100 bg-muted group-hover:bg-ink"
                            }`}
                          />
                        </span>
                      </span>
                    </button>
                  </h3>

                  <motion.div
                    id={`process-panel-${step.number}`}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={{
                      height: isActive ? "auto" : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: EASE_STATE }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="px-5 pb-6 sm:px-6">
                      <p className="type-body text-muted">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>

          <HairlineRule className="mt-4 bg-[#1C1916]/10" />
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="type-label text-muted tabular-nums">
              Prazo médio de {jlhContent.brand.deliveryTimeLabel} conforme a escala do projeto · {jlhContent.brand.region}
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
