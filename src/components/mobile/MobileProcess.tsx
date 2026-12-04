"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MobileMaskText } from "@/components/motion/EditorialMotion";
import { StepPhotoStack } from "@/components/motion/StepPhotoStack";
import { jlhContent } from "@/data/jlh-content";
import { EASE_EXPO, SPRING_LAYOUT } from "@/lib/motion";

const { process: proc } = jlhContent;

const TAB_SPRING = SPRING_LAYOUT;

export function MobileProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = proc.steps[activeIndex] ?? proc.steps[0];

  return (
    <section
      id="m-processo"
      className="relative z-20 scroll-mt-24 surface-light-ambient text-ink hairline-t pt-14 pb-24 px-5"
    >
      <div className="mx-auto max-w-[540px] flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <MobileMaskText as="h2" className="type-h2-m text-ink">
            {proc.title}
          </MobileMaskText>
          <p className="font-sans text-[0.92rem] leading-[1.52] text-muted">
            {proc.description}
          </p>
        </div>

        {/* Abas numeradas minimalistas com linha indicadora champagne */}
        <div
          role="tablist"
          aria-label="Etapas do processo JLH"
          className="grid grid-cols-4 border-b border-[#1C1916]/14"
        >
          {proc.steps.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`jlh-mtab ${isActive ? "jlh-mtab--on" : ""}`}
              >
                <span className="relative z-10">{step.number}</span>
                {isActive && (
                  <motion.span
                    layoutId="m-process-tab"
                    transition={TAB_SPRING}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#C5A47E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Palco único limpo com foto real da etapa ativa */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface shadow-[0_18px_40px_-18px_rgba(20,18,16,0.2)]">
            <StepPhotoStack
              steps={proc.steps}
              activeIndex={activeIndex}
              sizes="92vw"
            />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeStep.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{
                opacity: 0,
                y: -8,
                transition: { duration: 0.2, ease: EASE_EXPO },
              }}
              transition={{ duration: 0.36, ease: EASE_EXPO }}
              className="px-0.5 flex flex-col gap-1.5"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="jlh-idx">
                  {activeStep.number}
                </span>
                <h3 className="font-display font-semibold text-[1.18rem] leading-tight tracking-[-0.02em] text-ink">
                  {activeStep.title}
                </h3>
              </div>
              <p className="font-sans text-[0.875rem] leading-[1.54] text-muted">
                {activeStep.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
