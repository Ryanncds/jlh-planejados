"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconCheck } from "@/components/SiteIcons";
import { LuxuryButton } from "@/components/LuxuryButton";
import { MobileMaskText } from "@/components/motion/EditorialMotion";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { SPRING_ELASTIC, SPRING_LAYOUT } from "@/lib/motion";
import { MAX_CUSTOM_ENV_LENGTH, sanitizeCustomEnvironment } from "@/lib/sanitize";

const { environments, stages, ctaLabel } = jlhContent.contact.budgetBuilder;
const { whatsappUrl, title, description } = jlhContent.contact;

const STAGE_SPRING = SPRING_LAYOUT;
const FIELD_SPRING = { type: "spring" as const, stiffness: 420, damping: 26 };

export function MobileBudget() {
  const [selectedEnvs, setSelectedEnvs] = useState<string[]>([]);
  const [customEnv, setCustomEnv] = useState("");
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const hasOthers = selectedEnvs.includes("Outros");

  const toggleEnvironment = (env: string) => {
    setSelectedEnvs((prev) =>
      prev.includes(env) ? prev.filter((item) => item !== env) : [...prev, env]
    );
  };

  const sanitizedCustom = useMemo(
    () => sanitizeCustomEnvironment(customEnv),
    [customEnv]
  );

  const formattedEnvironments = useMemo(() => {
    return selectedEnvs.map((env) =>
      env === "Outros" && sanitizedCustom ? `Outros (${sanitizedCustom})` : env
    );
  }, [selectedEnvs, sanitizedCustom]);

  const whatsappHref = useMemo(() => {
    const lines: string[] = [
      "Olá! Gostaria de solicitar um orçamento com a JLH Planejados.",
    ];

    if (formattedEnvironments.length > 0) {
      lines.push(`Ambientes: ${formattedEnvironments.join(", ")}.`);
    }

    if (selectedStage) {
      lines.push(`Momento do imóvel: ${selectedStage}.`);
    }

    return `${whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [formattedEnvironments, selectedStage]);

  return (
    <section
      id="m-orcamento"
      className="relative z-20 scroll-mt-24 surface-dark-ambient text-[#F5F2EB] border-t border-[#C5A47E]/14 pt-16 pb-14 px-5"
    >
      <div className="mx-auto max-w-[540px] flex flex-col gap-5">
        <div>
          <MobileMaskText as="h2" className="type-h2-m text-[#F5F2EB]">
            {title}
          </MobileMaskText>
          <p className="mt-2 font-sans text-[0.92rem] leading-[1.52] text-[#F5F2EB]/75">
            {description}
          </p>
        </div>

        <div className="panel-arch-dark p-5 flex flex-col gap-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="type-label text-[#F5F2EB]">
                1. Quais ambientes deseja planejar?
              </span>
              {selectedEnvs.length > 0 && (
                <span className="type-label text-[#C5A47E] tabular-nums">
                  {selectedEnvs.length}
                </span>
              )}
            </div>

            <div
              role="group"
              aria-label="Ambientes desejados"
              className="mt-3 flex flex-wrap gap-2"
            >
              {environments.map((env) => {
                const isSelected = selectedEnvs.includes(env);
                return (
                  <motion.button
                    key={env}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_ELASTIC}
                    aria-pressed={isSelected}
                    onClick={() => toggleEnvironment(env)}
                    className={`jlh-chip jlh-chip--m ${isSelected ? "jlh-chip--on" : ""}`}
                  >
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.span
                          key="m-check"
                          initial={{ scale: 0, width: 0, opacity: 0 }}
                          animate={{ scale: 1, width: "auto", opacity: 1 }}
                          exit={{ scale: 0, width: 0, opacity: 0 }}
                          transition={SPRING_ELASTIC}
                          aria-hidden="true"
                          className="inline-flex items-center justify-center overflow-hidden text-[#141210]"
                        >
                          <IconCheck className="h-3.5 w-3.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <span>{env}</span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {hasOthers && (
                <motion.div
                  key="m-custom-env-field"
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={FIELD_SPRING}
                  className="overflow-hidden"
                >
                  <motion.div
                    className="pt-3.5"
                    initial={{ y: -12 }}
                    animate={{ y: 0 }}
                    transition={FIELD_SPRING}
                  >
                    <label
                      htmlFor="m-budget-custom-env"
                      className="block type-label text-[#F5F2EB]/75 mb-1.5"
                    >
                      Qual ambiente você tem em mente?
                    </label>
                    <input
                      id="m-budget-custom-env"
                      type="text"
                      maxLength={MAX_CUSTOM_ENV_LENGTH}
                      value={customEnv}
                      onChange={(event) =>
                        setCustomEnv(
                          event.target.value
                            .replace(/[<>]/g, "")
                            .slice(0, MAX_CUSTOM_ENV_LENGTH)
                        )
                      }
                      placeholder="Ex: lavanderia, adega, escritório..."
                      className="input-arch"
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-white/10 pt-4">
            <span className="block type-label text-[#F5F2EB]">
              2. Fase do imóvel
            </span>

            <div
              role="radiogroup"
              aria-label="Fase do imóvel"
              className="mt-3 flex flex-col gap-2"
            >
              {stages.map((stage) => {
                const isSelected = selectedStage === stage;
                return (
                  <motion.button
                    key={stage}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_ELASTIC}
                    onClick={() =>
                      setSelectedStage((prev) =>
                        prev === stage ? null : stage
                      )
                    }
                    className={`jlh-stage-m ${isSelected ? "jlh-stage-m--on" : ""}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="m-budget-stage-pill"
                        transition={STAGE_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[8px] bg-[#C5A47E]/14"
                      />
                    )}
                    <span className="relative z-10">{stage}</span>
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.span
                          key="m-stage-check"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={SPRING_ELASTIC}
                          aria-hidden="true"
                          className="relative z-10 inline-flex shrink-0 text-[#C5A47E]"
                        >
                          <IconCheck className="h-4 w-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <LuxuryButton
            variant="champagne"
            size="md"
            pulseSweep
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("budget_whatsapp_submit", {
                environments_count: formattedEnvironments.length,
                has_custom_other: hasOthers && sanitizedCustom.length > 0,
                project_stage: selectedStage ?? "nao_informado",
              })
            }
            className="w-full max-w-full"
          >
            {ctaLabel}
          </LuxuryButton>
        </div>
      </div>
    </section>
  );
}
