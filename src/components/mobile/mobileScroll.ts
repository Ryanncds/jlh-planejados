export const MOBILE_HEADER_FALLBACK_OFFSET = 84;

function scrollToTarget(top: number): void {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (document.documentElement.classList.contains("lenis")) {
    window.dispatchEvent(
      new CustomEvent("jlh:scroll-to", { detail: { top } })
    );
    return;
  }

  window.scrollTo({
    top,
    behavior: reducedMotion ? "auto" : "smooth",
  });
}

export function scrollToMobileSection(sectionId: string): void {
  const cleanId = sectionId.replace(/^#/, "");
  if (!cleanId || cleanId === "m-hero") {
    scrollToTarget(0);
    return;
  }

  const targetEl = document.getElementById(cleanId);
  if (!targetEl) return;

  const headerHeight = document
    .querySelector<HTMLElement>("[data-mobile-header]")
    ?.getBoundingClientRect().height;

  const offset =
    typeof headerHeight === "number" && headerHeight > 0
      ? Math.min(Math.max(Math.ceil(headerHeight) + 12, 72), 116)
      : MOBILE_HEADER_FALLBACK_OFFSET;

  const targetTop = Math.max(
    0,
    targetEl.getBoundingClientRect().top + window.scrollY - offset
  );

  scrollToTarget(targetTop);
}

export function scrollToMobileTop(): void {
  scrollToMobileSection("m-hero");
}
