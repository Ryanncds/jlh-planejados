export type Bezier = [number, number, number, number];

export const EASE_EXPO: Bezier = [0.16, 1, 0.3, 1];
export const EASE_EDITORIAL: Bezier = [0.22, 1, 0.36, 1];

export const SPRING_LIGHTBOX = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
};
export const SPRING_LAYOUT = {
  type: "spring" as const,
  stiffness: 380,
  damping: 30,
};
export const SPRING_ELASTIC = {
  type: "spring" as const,
  stiffness: 520,
  damping: 17,
  mass: 0.7,
};

export const MASK_HIDDEN = "105%";
export const MASK_SHOWN = "0%";

export const PHOTO_CLIP_HIDDEN = "inset(8% 0% 0% 0% round 16px)";
export const PHOTO_CLIP_SHOWN = "inset(0% 0% 0% 0% round 6px)";
export const PHOTO_SCALE_FROM = 1.08;

/** Wipe vertical sem opacity; a margem negativa evita cortar sombras de botões. */
export const WIPE_HIDDEN = "inset(0% -10% 100% -10%)";
export const WIPE_SHOWN = "inset(-60% -10% -60% -10%)";
