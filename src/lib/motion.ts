export type Bezier = [number, number, number, number];

/** Curva Soft-Close da JLH (power3.out): início firme e desaceleração longa e silenciosa. */
export const EASE_SOFT_CLOSE: Bezier = [0.22, 1, 0.36, 1];
export const EASE_EDITORIAL: Bezier = EASE_SOFT_CLOSE;
export const EASE_EXPO: Bezier = EASE_SOFT_CLOSE;

/** Curva para trocas de estado (abas, acordeão, modal) — <= 350ms sem trancos. */
export const EASE_STATE: Bezier = [0.45, 0, 0.55, 1];

/** Curva para revelação de fotografia (power2.out). */
export const EASE_PHOTO: Bezier = [0.25, 0.46, 0.45, 0.94];

export const TRANSITION_STATE = {
  duration: 0.25,
  ease: EASE_STATE,
} as const;

export const SPRING_LIGHTBOX = {
  duration: 0.45,
  ease: EASE_SOFT_CLOSE,
};

export const SPRING_LAYOUT = {
  duration: 0.3,
  ease: EASE_STATE,
};

export const MASK_HIDDEN = "24px";
export const MASK_SHOWN = "0px";

export const PHOTO_SCALE_FROM = 1.06;

export const WIPE_HIDDEN = "inset(0% -10% 100% -10%)";
export const WIPE_SHOWN = "inset(-60% -10% -60% -10%)";
