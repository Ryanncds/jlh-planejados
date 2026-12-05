"use client";

export function SiteIconSprite() {
  return (
    <svg aria-hidden="true" className="hidden" width="0" height="0">
      <defs>
        <symbol id="jlh-ic-arrow-ur" viewBox="0 0 24 24">
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </symbol>
        <symbol id="jlh-ic-arrow-up" viewBox="0 0 24 24">
          <path d="m5 12 7-7 7 7" />
          <path d="M12 19V5" />
        </symbol>
        <symbol id="jlh-ic-map-pin" viewBox="0 0 24 24">
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </symbol>
        <symbol id="jlh-ic-clock" viewBox="0 0 24 24">
          <path d="M12 6v6l4 2" />
          <circle cx="12" cy="12" r="10" />
        </symbol>
        <symbol id="jlh-ic-msg" viewBox="0 0 24 24">
          <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        </symbol>
        <symbol id="jlh-ic-shield" viewBox="0 0 24 24">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </symbol>
        <symbol id="jlh-ic-wrench" viewBox="0 0 24 24">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
        </symbol>
        <symbol id="jlh-ic-check" viewBox="0 0 24 24">
          <path d="M20 6 9 17l-5-5" />
        </symbol>
        <symbol id="jlh-ic-ig" viewBox="0 0 24 24">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </symbol>
        <symbol id="jlh-ic-fb" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </symbol>
        <symbol id="jlh-ic-wa" viewBox="0 0 24 24">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </symbol>
        <path
          id="jlh-ic-star"
          d="M7 0.9l1.82 3.69 4.08.59-2.95 2.88.7 4.06L7 10.2l-3.65 1.92.7-4.06L1.1 5.18l4.08-.59L7 0.9z"
        />
      </defs>
    </svg>
  );
}

interface IconProps {
  className?: string;
}

function StrokeUse({ id, className, variant }: IconProps & { id: string; variant?: "thin" | "bold" }) {
  const cls = [
    "jlh-ic",
    variant === "thin" ? "jlh-ic--thin" : variant === "bold" ? "jlh-ic--bold" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export const IconArrowUpRight = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-arrow-ur" className={className} />
);

export const IconArrowRight = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={`jlh-ic ${className}`} aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const IconArrowDownRight = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={`jlh-ic ${className}`} aria-hidden="true">
    <path d="m7 7 10 10" />
    <path d="M17 7v10H7" />
  </svg>
);

export const IconArrowLeft = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={`jlh-ic ${className}`} aria-hidden="true">
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </svg>
);

export const IconClose = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={`jlh-ic ${className}`} aria-hidden="true">
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const IconArrowUp = ({ className = "h-3.5 w-3.5" }: IconProps) => (
  <StrokeUse id="jlh-ic-arrow-up" className={className} />
);

export const IconMapPin = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-map-pin" className={className} />
);

export const IconClock = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-clock" className={className} />
);

export const IconMessage = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-msg" className={className} />
);

export const IconShield = ({ className = "h-5 w-5" }: IconProps) => (
  <StrokeUse id="jlh-ic-shield" className={className} />
);

export const IconWrench = ({ className = "h-5 w-5" }: IconProps) => (
  <StrokeUse id="jlh-ic-wrench" className={className} />
);

export const IconCheck = ({ className = "h-3 w-3" }: IconProps) => (
  <StrokeUse id="jlh-ic-check" className={className} variant="bold" />
);

export const IconInstagram = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-ig" className={className} variant="thin" />
);

export const IconFacebook = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-fb" className={className} variant="thin" />
);

export const IconWhatsApp = ({ className = "h-4 w-4" }: IconProps) => (
  <StrokeUse id="jlh-ic-wa" className={className} variant="thin" />
);

export function FiveStarsIcon({ className = "h-3.5 w-[86px]" }: IconProps) {
  return (
    <svg
      viewBox="0 0 86 14"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <use href="#jlh-ic-star" x="0" />
      <use href="#jlh-ic-star" x="18" />
      <use href="#jlh-ic-star" x="36" />
      <use href="#jlh-ic-star" x="54" />
      <use href="#jlh-ic-star" x="72" />
    </svg>
  );
}
