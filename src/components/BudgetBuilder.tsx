"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { LuxuryButton } from "@/components/LuxuryButton";
import { jlhContent } from "@/data/jlh-content";
import { trackEvent } from "@/lib/analytics";
import { EASE_EXPO, SPRING_ELASTIC, SPRING_LAYOUT, WIPE_HIDDEN, WIPE_SHOWN } from "@/lib/motion";
import { MAX_CUSTOM_ENV_LENGTH, sanitizeCustomEnvironment } from "@/lib/sanitize";

const { environments, stages, ctaLabel } = jlhContent.contact.budgetBuilder;
const { whatsappUrl } = jlhContent.contact;

const STAGE_SPRING = SPRING_LAYOUT;
const FIELD_SPRING = { type: "spring" as const, stiffness: 420, damping: 26 };

export function BudgetBuilder() {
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

  const hasSelection =
    formattedEnvironments.length > 0 || selectedStage !== null;

  return (
    <div
      id="orcamento"
      className="panel-arch-dark relative overflow-hidden p-6 sm:p-8"
    >
      <div className="flex flex-col gap-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="type-label text-[#F4F5F3]">
              1. Quais ambientes deseja planejar?
            </span>
            {selectedEnvs.length > 0 && (
              <span className="type-label text-[#C5A47E] tabular-nums">
                {selectedEnvs.length}{" "}
                {selectedEnvs.length === 1 ? "selecionado" : "selecionados"}
              </span>
            )}
          </div>

          <div
            role="group"
            aria-label="Ambientes desejados"
            className="mt-4 flex flex-wrap gap-2.5"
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
                  className={`jlh-chip ${isSelected ? "jlh-chip--on" : ""}`}
                >
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.span
                        key="check"
                        initial={{ scale: 0, width: 0, opacity: 0 }}
                        animate={{ scale: 1, width: "auto", opacity: 1 }}
                        exit={{ scale: 0, width: 0, opacity: 0 }}
                        transition={SPRING_ELASTIC}
                        aria-hidden="true"
                        className="inline-flex items-center justify-center overflow-hidden text-[#141210]"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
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
                key="custom-env-field"
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                transition={FIELD_SPRING}
                className="overflow-hidden"
              >
                <motion.div
                  className="pt-4"
                  initial={{ y: -14 }}
                  animate={{ y: 0 }}
                  transition={FIELD_SPRING}
                >
                  <label
                    htmlFor="budget-custom-env"
                    className="block type-label text-[#F4F5F3]/75 mb-2"
                  >
                    Qual ambiente você tem em mente?
                  </label>
                  <input
                    id="budget-custom-env"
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

        <div className="border-t border-white/10 pt-5">
          <span className="block type-label text-[#F4F5F3]">
            2. Fase do imóvel
          </span>

          <div
            role="radiogroup"
            aria-label="Fase do imóvel"
            className="mt-4 flex flex-wrap gap-2.5"
          >
            {stages.map((stage) => {
              const isSelected = selectedStage === stage;
              return (
                <motion.button
                  key={stage}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  whileTap={{ scale: 0.95 }}
                  transition={SPRING_ELASTIC}
                  onClick={() =>
                    setSelectedStage((prev) => (prev === stage ? null : stage))
                  }
                  className={`jlh-stage ${isSelected ? "jlh-stage--on" : ""}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="budget-stage-pill"
                      transition={STAGE_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#C5A47E]/14"
                    />
                  )}
                  <span className="relative z-10">{stage}</span>
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.span
                        key="stage-check"
                        initial={{ scale: 0, width: 0, opacity: 0 }}
                        animate={{ scale: 1, width: "auto", opacity: 1 }}
                        exit={{ scale: 0, width: 0, opacity: 0 }}
                        transition={SPRING_ELASTIC}
                        aria-hidden="true"
                        className="relative z-10 inline-flex items-center overflow-hidden text-[#C5A47E]"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {hasSelection && (
              <motion.p
                key={`${formattedEnvironments.join(",")}-${selectedStage ?? ""}`}
                initial={{ clipPath: WIPE_HIDDEN, y: 8 }}
                animate={{ clipPath: WIPE_SHOWN, y: 0 }}
                exit={{ clipPath: "inset(100% 0% 0% 0%)", y: -6 }}
                transition={{ duration: 0.45, ease: EASE_EXPO }}
                className="type-label text-[#F4F5F3]/70 leading-relaxed"
              >
                Resumo pronto para envio:{" "}
                <span className="text-[#F4F5F3]">
                  {[
                    formattedEnvironments.length > 0
                      ? formattedEnvironments.join(", ")
                      : null,
                    selectedStage,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </motion.p>
            )}
          </AnimatePresence>

          <LuxuryButton
            variant="champagne"
            size="lg"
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
            className="w-full sm:w-fit"
          >
            {ctaLabel}
          </LuxuryButton>
        </div>
      </div>
    </div>
  );
}
