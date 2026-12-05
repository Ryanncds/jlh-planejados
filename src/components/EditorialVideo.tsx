"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface EditorialVideoProps {
  src: string;
  poster: string;
  ariaLabel: string;
  className?: string;
}

/**
 * Vídeo editorial leve com lazy playback via IntersectionObserver:
 * nunca disputa banda com o Hero/LCP e respeita prefers-reduced-motion.
 */
export function EditorialVideo({
  src,
  poster,
  ariaLabel,
  className = "h-full w-full object-cover",
}: EditorialVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      void video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      playsInline
      loop
      preload="metadata"
      aria-label={ariaLabel}
      className={className}
    />
  );
}
