"use client";

import { SlidersHorizontal } from "lucide-react";
import { openCookieSettings } from "@/lib/consent";

interface CookiePreferencesTriggerProps {
  label?: string;
  variant?: "button" | "link";
  className?: string;
}

export function CookiePreferencesTrigger({
  label = "Gerenciar preferências de cookies",
  variant = "button",
  className = "",
}: CookiePreferencesTriggerProps) {
  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={() => openCookieSettings()}
        className={`cursor-pointer transition-colors duration-200 hover:text-[#C5A47E] ${className}`}
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openCookieSettings()}
      className={`inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#F5F2EB]/85 bg-[#F5F2EB] px-5 py-2.5 font-sans text-[0.875rem] font-semibold text-[#141210] transition-colors duration-150 hover:bg-[#FAF8F4] active:scale-[0.98] cursor-pointer ${className}`}
    >
      <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
