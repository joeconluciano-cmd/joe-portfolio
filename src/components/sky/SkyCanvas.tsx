"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { createClouds, drawClouds, updateClouds, type Cloud } from "./clouds";
import { createStars, drawMeteor, drawStars, spawnMeteor, updateStars, type Meteor, type Star } from "./stars";

/*
 * HOW THE SKY WORKS
 * One fixed full-screen <canvas> sits behind the page. A single number, `mix`,
 * goes from 0 (night) to 1 (day). Every frame we:
 *   1. paint a gradient blended between the night and day colours,
 *   2. paint the moon/sun glow (same spot, so the moon "becomes" the sun),
 *   3. paint stars with opacity (1 - mix) and clouds with opacity mix.
 * When the theme changes, mix eases toward its new target, which gives the
 * sunrise/sunset morph for free.
 *
 * Performance: capped particle counts, devicePixelRatio capped, 30fps on
 * small screens, the loop only starts once the page has finished loading,
 * it stops when the tab is hidden, and with prefers-reduced-motion we draw
 * one still frame instead of animating.
 */

type RGB = [number, number, number];
const NIGHT: RGB[] = [
  [3, 5, 13],
  [7, 11, 31],
  [14, 19, 52],
];
const DAY: RGB[] = [
  [74, 160, 222],
  [140, 204, 241],
  [226, 243, 251],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mixRGB = (a: RGB, b: RGB, t: number) =>
  `rgb(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))})`;

export function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const targetRef = useRef(theme === "light" ? 1 : 0);
  const wakeRef = useRef<() => void>(() => {});

  // Tell the running loop about theme changes without restarting it.
  useEffect(() => {
    targetRef.current = theme === "light" ? 1 : 0;
    wakeRef.current();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;

    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let clouds: Cloud[] = [];
    let meteor: Meteor | null = null;
    let nextMeteorAt = 6;
    // Start at the real theme (read from <html>) so there's no morph on load.
    let mix = document.documentElement.classList.contains("dark") ? 0 : 1;
    targetRef.current = mix;
    const mouse = { x: 0, y: 0, active: false };
    let raf = 0;
    let last = 0;
    let ready = false; // becomes true once the page is loaded and idle
    let idleHandle = 0;
    let time = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      const prevW = w;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Mobile browsers resize when the URL bar hides; only rebuild on real width changes.
      if (prevW !== w || !stars.length) {
        stars = createStars(w, h);
        clouds = createClouds(w, h);
      }
    }

    function draw(dt: number) {
      if (!ctx) return;
      // 1. Sky gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, mixRGB(NIGHT[0], DAY[0], mix));
      grad.addColorStop(0.55, mixRGB(NIGHT[1], DAY[1], mix));
      grad.addColorStop(1, mixRGB(NIGHT[2], DAY[2], mix));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 2. Moon ⇄ sun. On desktop it sits in the open space between the
      // name and the photo; on smaller screens, top-right below the navbar.
      const cx = w >= 1024 ? w * 0.56 : w * 0.82;
      // Never higher than 128px, so it always sits below the navbar,
      // even in short browser windows.
      const cy = Math.max(h * 0.13, 128);
      const night = 1 - mix;
      if (night > 0.01) {
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.35);
        glow.addColorStop(0, `rgba(201, 216, 255, ${0.22 * night})`);
        glow.addColorStop(0.3, `rgba(130, 150, 220, ${0.08 * night})`);
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        const moon = ctx.createRadialGradient(cx - 8, cy - 8, 2, cx, cy, 30);
        moon.addColorStop(0, `rgba(250, 251, 255, ${night})`);
        moon.addColorStop(1, `rgba(196, 207, 236, ${night})`);
        ctx.fillStyle = moon;
        ctx.beginPath();
        ctx.arc(cx, cy, w < 768 ? 20 : 28, 0, Math.PI * 2);
        ctx.fill();
      }
      if (mix > 0.01) {
        const sun = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.55);
        sun.addColorStop(0, `rgba(255, 246, 220, ${0.95 * mix})`);
        sun.addColorStop(0.06, `rgba(255, 214, 140, ${0.7 * mix})`);
        sun.addColorStop(0.25, `rgba(255, 196, 120, ${0.22 * mix})`);
        sun.addColorStop(1, "rgba(255, 200, 140, 0)");
        ctx.fillStyle = sun;
        ctx.fillRect(0, 0, w, h);
        // Warm haze near the horizon.
        const haze = ctx.createLinearGradient(0, h * 0.6, 0, h);
        haze.addColorStop(0, "rgba(255, 226, 190, 0)");
        haze.addColorStop(1, `rgba(255, 226, 190, ${0.35 * mix})`);
        ctx.fillStyle = haze;
        ctx.fillRect(0, h * 0.6, w, h * 0.4);
      }

      // 3. Stars, a shooting star now and then, and clouds
      drawStars(ctx, stars, time, night, mouse, w < 640 ? 95 : 135);
      if (!reduced && night > 0.5) {
        if (!meteor && time > nextMeteorAt) {
          meteor = spawnMeteor(w, h);
          nextMeteorAt = time + 9 + Math.random() * 10;
        }
        if (meteor) {
          drawMeteor(ctx, meteor, dt, night);
          if (meteor.life <= 0) meteor = null;
        }
      }
      drawClouds(ctx, clouds, mix);
    }

    function frame(now: number) {
      // Phones: skip every other frame (~30fps). The drift is slow, so it
      // looks the same and costs half the battery.
      if (w < 768 && now - last < 30) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); // clamp after tab switches
      last = now;
      time += dt;
      // Ease mix toward the theme target (frame-rate independent).
      mix += (targetRef.current - mix) * (1 - Math.exp(-dt * 2.4));
      if (Math.abs(targetRef.current - mix) < 0.001) mix = targetRef.current;
      updateStars(stars, w, h, dt);
      updateClouds(clouds, w, dt);
      draw(dt);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduced || !ready) {
        // Still frame only.
        mix = targetRef.current;
        draw(0);
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    // Theme changed: if we're showing a still frame, repaint it.
    wakeRef.current = () => {
      if (reduced || !ready) start();
    };

    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    const onResize = () => {
      resize();
      if (reduced) draw(0);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onPointerLeave = () => (mouse.active = false);
    const onReducedChange = () => {
      reduced = reducedQuery.matches;
      start();
    };

    resize();
    start(); // paints one still frame right away

    // Begin animating only after the page has loaded and the browser is idle,
    // so the sky never competes with the content for the first seconds.
    const begin = () => {
      const run = () => {
        ready = true;
        if (!document.hidden) start();
      };
      // Safari has no requestIdleCallback; fall back to a short timeout.
      if (typeof window.requestIdleCallback === "function") idleHandle = window.requestIdleCallback(run, { timeout: 2500 });
      else idleHandle = setTimeout(run, 1200) as unknown as number;
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reducedQuery.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", begin);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleHandle);
      clearTimeout(idleHandle);
      wakeRef.current = () => {};
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
