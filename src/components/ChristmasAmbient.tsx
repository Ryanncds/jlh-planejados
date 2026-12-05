"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { SEASONAL_THEME } from "@/lib/seasonal";

interface SnowParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vxBias: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  angle: number;
  spin: number;
  alpha: number;
  crystal: boolean;
}

interface ChristmasAmbientProps {
  className?: string;
}

const subscribeNoop = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

function buildCrystalSprite(dpr: number): HTMLCanvasElement {
  const size = 32;
  const sprite = document.createElement("canvas");
  sprite.width = Math.round(size * dpr);
  sprite.height = Math.round(size * dpr);
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  sctx.translate(size / 2, size / 2);
  sctx.strokeStyle = "#FAF8F4";
  sctx.lineWidth = 1.15;
  sctx.lineCap = "round";
  sctx.shadowColor = "rgba(92, 78, 62, 0.42)";
  sctx.shadowBlur = 2.5;

  const arm = 10.5;
  for (let i = 0; i < 6; i++) {
    sctx.save();
    sctx.rotate((i * Math.PI) / 3);
    sctx.beginPath();
    sctx.moveTo(0, 0);
    sctx.lineTo(0, -arm);
    // Delicate architectural chevron barbs
    sctx.moveTo(0, -5.2);
    sctx.lineTo(-2.5, -7.4);
    sctx.moveTo(0, -5.2);
    sctx.lineTo(2.5, -7.4);
    sctx.stroke();
    sctx.restore();
  }

  sctx.fillStyle = "#FAF8F4";
  sctx.beginPath();
  sctx.arc(0, 0, 1.25, 0, Math.PI * 2);
  sctx.fill();

  return sprite;
}

function createParticles(
  width: number,
  height: number,
  isMobile: boolean
): SnowParticle[] {
  const count = isMobile ? 26 : 42;
  const crystalCount = isMobile ? 6 : 10;
  const list: SnowParticle[] = [];

  for (let i = 0; i < count; i++) {
    const isCrystal = i < crystalCount;
    const r = isCrystal
      ? isMobile
        ? 4.6 + (i % 3) * 1.1
        : 5.0 + (i % 4) * 0.9
      : isMobile
        ? 1.05 + ((i * 7) % 10) * 0.11
        : 1.0 + ((i * 7) % 10) * 0.12;

    const alpha = isCrystal
      ? isMobile
        ? 0.56 + (i % 3) * 0.1
        : 0.48 + (i % 3) * 0.11
      : isMobile
        ? 0.34 + ((i * 17) % 10) * 0.036
        : 0.28 + ((i * 17) % 10) * 0.032;

    list.push({
      x: ((i * 137.5) % 100) * 0.01 * width,
      y: ((i * 73.1) % 100) * 0.01 * height,
      r,
      vy: isCrystal
        ? 0.32 + (i % 4) * 0.08
        : 0.22 + ((i * 19) % 10) * 0.03,
      vxBias: ((i % 5) - 2) * 0.035,
      driftAmp: isCrystal ? 0.22 : 0.14 + ((i * 13) % 7) * 0.035,
      driftSpeed: 0.36 + ((i * 11) % 5) * 0.12,
      phase: i * 1.17,
      angle: i * 0.72,
      spin: (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 3) * 0.002),
      alpha,
      crystal: isCrystal,
    });
  }

  return list;
}

export function ChristmasAmbient({
  className = "pointer-events-none absolute inset-0 z-[4] h-full w-full",
}: ChristmasAmbientProps) {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientMounted,
    getServerMounted
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!SEASONAL_THEME.christmas || !mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const target = canvas.parentElement ?? canvas;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let tabVisible = !document.hidden;
    let isInView = true;
    let rafId = 0;
    let lastDrawMs = 0;
    let width = 0;
    let height = 0;
    let isMobile = window.innerWidth < 1024;
    let dpr = 1;
    let particles: SnowParticle[] = [];
    let sprite = buildCrystalSprite(Math.min(window.devicePixelRatio || 1, 1.75));
    let lastScrollY = window.scrollY;
    let scrollPush = 0;

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (reducedMotion || !tabVisible || !isInView || width <= 0 || height <= 0) {
        return;
      }

      const minFrameGap = isMobile ? 28 : 0;
      if (minFrameGap > 0 && now - lastDrawMs < minFrameGap) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      lastDrawMs = now;

      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      const scrollShift = scrollPush;
      scrollPush *= 0.84;

      for (const p of particles) {
        const depth = p.crystal ? 1.0 : 0.65;
        p.y += p.vy - scrollShift * 0.08 * depth;
        p.x += p.vxBias + Math.sin(t * p.driftSpeed + p.phase) * p.driftAmp;

        if (p.y > height + 14) {
          p.y = -14;
          p.x = (p.x + width * 0.37) % width;
        } else if (p.y < -14) {
          p.y = height + 14;
        }
        if (p.x < -14) p.x = width + 14;
        else if (p.x > width + 14) p.x = -14;

        if (p.crystal) {
          p.angle += p.spin;
          const drawSize = p.r * 2.2;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.drawImage(
            sprite,
            -drawSize / 2,
            -drawSize / 2,
            drawSize,
            drawSize
          );
          ctx.restore();
        } else {
          ctx.save();
          ctx.shadowColor = "rgba(92, 78, 62, 0.32)";
          ctx.shadowBlur = 2;
          ctx.fillStyle = `rgba(255, 253, 248, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (reducedMotion || !tabVisible || !isInView || width <= 0 || height <= 0) {
        stopLoop();
        if (reducedMotion && width > 0 && height > 0) {
          ctx.clearRect(0, 0, width, height);
        }
      } else if (!rafId) {
        lastDrawMs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const setup = () => {
      const rect = target.getBoundingClientRect();
      width = Math.round(rect.width);
      height = Math.round(rect.height);

      if (width <= 0 || height <= 0) {
        stopLoop();
        return;
      }

      const nextMobile = window.innerWidth < 1024;
      const maxDpr = nextMobile ? 1.5 : 1.75;
      const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);

      if (nextDpr !== dpr) {
        dpr = nextDpr;
        sprite = buildCrystalSprite(dpr);
      }

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0 || nextMobile !== isMobile) {
        isMobile = nextMobile;
        particles = createParticles(width, height, isMobile);
      } else {
        for (const p of particles) {
          p.x = p.x % width;
          p.y = p.y % height;
        }
      }

      syncLoop();
    };

    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      scrollPush = Math.max(-18, Math.min(18, scrollPush + delta * 0.25));
    };

    const handleVisibility = () => {
      tabVisible = !document.hidden;
      syncLoop();
    };

    const handleMotion = () => {
      reducedMotion = motionQuery.matches;
      syncLoop();
    };

    setup();

    const ro = new ResizeObserver(setup);
    ro.observe(target);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (isInView && (width <= 0 || height <= 0)) {
          setup();
        } else {
          syncLoop();
        }
      },
      { threshold: 0 }
    );
    io.observe(target);

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotion);

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotion);
    };
  }, [mounted]);

  if (!SEASONAL_THEME.christmas || !mounted) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}
