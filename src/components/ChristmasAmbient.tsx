"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { SEASONAL_THEME } from "@/lib/seasonal";

interface ChristmasAmbientProps {
  mode: "desktop" | "mobile";
}

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  alpha: number;
  warm: boolean;
  bokeh: boolean;
}

const subscribeNoop = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

function createMotes(
  width: number,
  height: number,
  mode: "desktop" | "mobile"
): AmbientMote[] {
  const count = mode === "desktop" ? 28 : 14;
  const motes: AmbientMote[] = [];

  for (let i = 0; i < count; i++) {
    const isBokeh = mode === "desktop" && i < 5;
    const r = isBokeh ? 2.1 + (i % 3) * 0.35 : 0.95 + ((i * 7) % 10) * 0.14;
    motes.push({
      x: ((i * 137.5) % 100) * 0.01 * width,
      y: ((i * 73.1) % 100) * 0.01 * height,
      r,
      vy: 0.18 + ((i * 19) % 10) * 0.03,
      driftAmp: 0.12 + ((i * 13) % 7) * 0.04,
      driftSpeed: 0.4 + ((i * 11) % 5) * 0.15,
      phase: i * 1.17,
      alpha: isBokeh ? 0.22 + (i % 2) * 0.08 : 0.16 + ((i * 23) % 10) * 0.026,
      warm: i % 3 === 0 || isBokeh,
      bokeh: isBokeh,
    });
  }

  return motes;
}

export function ChristmasAmbient({ mode }: ChristmasAmbientProps) {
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

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let inViewport = true;
    let tabVisible = !document.hidden;
    let rafId = 0;
    let lastDrawMs = 0;
    let width = 0;
    let height = 0;
    let motes: AmbientMote[] = [];

    const maxDpr = mode === "desktop" ? 1.75 : 1.5;
    const minFrameGap = mode === "desktop" ? 0 : 32;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (motes.length === 0) {
        motes = createMotes(width, height, mode);
      } else {
        for (const mote of motes) {
          mote.x = mote.x % width;
          mote.y = mote.y % height;
        }
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (reducedMotion || !inViewport || !tabVisible) return;

      if (minFrameGap > 0 && now - lastDrawMs < minFrameGap) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      lastDrawMs = now;

      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.001;

        for (const mote of motes) {
          mote.y += mote.vy;
          mote.x += Math.sin(t * mote.driftSpeed + mote.phase) * mote.driftAmp;

          if (mote.y > height + 8) {
            mote.y = -8;
            mote.x = (mote.x + width * 0.37) % width;
          }
          if (mote.x < -8) mote.x = width + 8;
          if (mote.x > width + 8) mote.x = -8;

          const rgb = mote.warm ? "232, 213, 183" : "245, 242, 235";

          if (mote.bokeh) {
            const grad = ctx.createRadialGradient(
              mote.x,
              mote.y,
              0,
              mote.x,
              mote.y,
              mote.r * 3.1
            );
            grad.addColorStop(0, `rgba(${rgb}, ${mote.alpha})`);
            grad.addColorStop(0.45, `rgba(${rgb}, ${mote.alpha * 0.35})`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(mote.x, mote.y, mote.r * 3.1, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${rgb}, ${mote.alpha})`;
            ctx.beginPath();
            ctx.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (reducedMotion || !inViewport || !tabVisible) {
        stopLoop();
        if (reducedMotion && width > 0 && height > 0) {
          ctx.clearRect(0, 0, width, height);
        }
      } else if (!rafId) {
        lastDrawMs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    syncLoop();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = Boolean(entries[0]?.isIntersecting);
        syncLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const handleVisibility = () => {
      tabVisible = !document.hidden;
      syncLoop();
    };
    const handleMotion = () => {
      reducedMotion = motionQuery.matches;
      syncLoop();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotion);

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotion);
    };
  }, [mode, mounted]);

  if (!SEASONAL_THEME.christmas || !mounted) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
    />
  );
}
