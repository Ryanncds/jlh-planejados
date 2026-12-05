"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/materials-reviews-faq";

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix?: string;
}

export function FaqAccordion({ items, idPrefix = "faq" }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-y border-[#1C1916]/14 divide-y divide-[#1C1916]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${idPrefix}-btn-${item.id}`;
        const panelId = `${idPrefix}-panel-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full min-h-[54px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="font-display text-[1rem] sm:text-[1.08rem] font-semibold tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-[#7D5E3A]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#1C1916]/14 text-ink transition-colors duration-150 group-hover:border-[#1C1916]/35"
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <path d="M8 3v10" />
                    <path d="M3 8h10" />
                  </svg>
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`jlh-faq-panel ${isOpen ? "jlh-faq-panel--open" : ""}`}
            >
              <div className="jlh-faq-inner">
                <p className="pb-5 pr-10 font-sans text-[0.9375rem] leading-[1.64] text-muted max-w-[60ch]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
