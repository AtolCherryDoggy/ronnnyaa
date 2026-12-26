import { useEffect, useSyncExternalStore } from "react";

// Stardust shaken off the pointer as it moves: white and pale gold specks,
// with a small star now and then, drifting down and fading. Computers only (a
// fine pointer that hovers), not for those who ask for less motion, and
// off when the viewer turns it off (kept in this browser). The canvas is
// drawn only while sparkles are in the air, so a still page costs nothing.

const COLOURS = ["#ffffff", "#fff3d2", "#f1d492", "#d6deea"];
// Deeper gold on the light theme, where pale specks would not show.
const COLOURS_LIGHT = ["#b98d34", "#cfa448", "#e4c67c", "#ffffff"];
const KEY = "commung-sparkle-cursor";
const EVERY_MS = 40; // at most one pinch of dust this often

let enabled = true;
try {
  enabled = localStorage.getItem(KEY) !== "off";
} catch {}
const listeners = new Set<() => void>();

/** Whether the sparkles are on, and the call that turns them on or off. */
export function useSparkleCursor() {
  const on = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => enabled,
    () => true,
  );
  return {
    on,
    setOn: (value: boolean) => {
      enabled = value;
      try {
        localStorage.setItem(KEY, value ? "on" : "off");
      } catch {}
      for (const listener of listeners) listener();
    },
  };
}

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  star: boolean;
  colour: string;
  twinkle: number;
}

export function SparkleCursor() {
  const { on } = useSparkleCursor();
  useEffect(() => {
    if (!on) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.className = "sparkle-cursor";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const fit = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();

    let sparkles: Sparkle[] = [];
    let frame = 0;
    let last = 0;

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      sparkles = sparkles.filter((s) => s.life > 0);
      for (const s of sparkles) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.98;
        s.twinkle += 0.16;
        s.life -= 0.013;
        const glow = 0.6 + 0.4 * Math.abs(Math.sin(s.twinkle));
        ctx.globalAlpha = Math.max(s.life, 0) * glow;
        ctx.fillStyle = s.colour;
        ctx.beginPath();
        if (s.star) {
          // Four thin points, shrinking as the star fades.
          const r = s.size * (0.4 + 0.6 * Math.max(s.life, 0));
          ctx.moveTo(s.x, s.y - r);
          ctx.quadraticCurveTo(s.x, s.y, s.x + r, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
          ctx.quadraticCurveTo(s.x, s.y, s.x - r, s.y);
          ctx.quadraticCurveTo(s.x, s.y, s.x, s.y - r);
        } else ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = sparkles.length ? requestAnimationFrame(draw) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < EVERY_MS) return;
      last = now;
      const colours = document.documentElement.classList.contains("dark")
        ? COLOURS
        : COLOURS_LIGHT;
      for (let i = 0; i < 2; i++) {
        const star = Math.random() < 0.22;
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.7,
          vy: 0.15 + Math.random() * 0.5,
          life: 0.7 + Math.random() * 0.3,
          size: star ? 4.5 + Math.random() * 3 : 0.6 + Math.random() * 0.9,
          star,
          colour: colours[Math.floor(Math.random() * colours.length)] ?? "#fff",
          twinkle: Math.random() * 6,
        });
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", fit);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", fit);
      cancelAnimationFrame(frame);
      canvas.remove();
    };
  }, [on]);
  return null;
}
