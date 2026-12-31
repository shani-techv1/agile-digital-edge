"use client";

import { useEffect, useRef } from "react";
import { SHAPES } from "./shapes";

const DOTS = 850;
const MORPH = 1000;
const HOLD = 700;
const REACH = 55;

// Dots that gather into a few line drawings and rest on the last one. The run takes under five
// seconds, starts when the art is on screen, and then stops drawing. Pointing at it moves the dots
// and shows the next drawing. Decorative only, so it is hidden from assistive technology.
export default function DotArt({ shapes, className = "" }) {
  const ref = useRef(null);
  const names = shapes.join(" ");

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    const targets = names.split(" ").map((name) => sample(SHAPES[name]));
    const last = targets.length - 1;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = targets[0].map(([x, y]) => {
      const angle = Math.random() * Math.PI * 2;
      const spread = 0.3 + Math.random() * 0.35;
      return { x, y, fromX: 0.5 + Math.cos(angle) * spread, fromY: 0.5 + Math.sin(angle) * spread, delay: Math.random() * 0.35, size: 0.9 + Math.random() * 0.9 };
    });

    let width = 0;
    let height = 0;
    let frame = 0;
    let shape = still ? last : 0;
    let startedAt = 0;
    let started = still;
    let sequence = !still; // The first run plays every drawing in turn.
    let pointer = null;

    const paint = (now) => {
      const progress = still ? 1 : (now - startedAt) / MORPH;
      const side = Math.min(width, height);
      const left = (width - side) / 2;
      const top = (height - side) / 2;
      context.clearRect(0, 0, width, height);

      dots.forEach((dot, index) => {
        const [toX, toY] = targets[shape][index];
        const t = Math.min(1, Math.max(0, (progress - dot.delay) / 0.65));
        const eased = 1 - (1 - t) ** 3;
        dot.x = dot.fromX + (toX - dot.fromX) * eased;
        dot.y = dot.fromY + (toY - dot.fromY) * eased;
        let x = left + dot.x * side;
        let y = top + dot.y * side;
        if (pointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          if (distance < REACH) {
            x += (dx / distance) * (REACH - distance) * 0.6;
            y += (dy / distance) * (REACH - distance) * 0.6;
          }
        }
        // Site blue on the left, site green on the right.
        const mix = Math.min(1, Math.max(0, dot.x));
        context.fillStyle = `rgb(${76 - 40 * mix} ${145 + 50 * mix} ${250 - 105 * mix})`;
        context.beginPath();
        context.arc(x, y, dot.size, 0, Math.PI * 2);
        context.fill();
      });
      return progress;
    };

    const tick = (now) => {
      const progress = paint(now);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else if (sequence && shape < last) {
        if (now - startedAt >= MORPH + HOLD) next(now);
        frame = requestAnimationFrame(tick);
      } else {
        sequence = false;
        frame = 0;
      }
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const next = (now) => {
      dots.forEach((dot) => {
        dot.fromX = dot.x;
        dot.fromY = dot.y;
      });
      shape = (shape + 1) % targets.length;
      startedAt = now;
    };

    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      if (started && width) paint(performance.now());
    });
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        if (started) return;
        started = true;
        startedAt = performance.now();
        run();
      },
      { threshold: 0.3 },
    );
    const enter = () => {
      if (still || !started || sequence || frame) return;
      next(performance.now());
      run();
    };
    const move = (event) => {
      if (still || !started) return;
      pointer = { x: event.offsetX, y: event.offsetY };
      run();
    };
    const leave = () => {
      pointer = null;
      if (started) run();
    };

    resize.observe(canvas);
    seen.observe(canvas);
    canvas.addEventListener("pointerenter", enter);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      canvas.removeEventListener("pointerenter", enter);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [names]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

// Evenly picks points along the strokes of a drawing, as positions from 0 to 1.
function sample(path) {
  const size = 240;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.scale(size / 24, size / 24);
  context.lineWidth = 1.3;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.stroke(new Path2D(path));
  const { data } = context.getImageData(0, 0, size, size);
  const filled = [];
  for (let index = 3; index < data.length; index += 4) {
    if (data[index] > 128) filled.push((index - 3) / 4);
  }
  const points = Array.from({ length: DOTS }, (_, index) => {
    const pixel = filled[Math.floor(((index + Math.random()) / DOTS) * filled.length)];
    return [(pixel % size) / size, Math.floor(pixel / size) / size];
  });
  // Shuffled so dots cross over between drawings instead of sliding down in rows.
  for (let index = points.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [points[index], points[other]] = [points[other], points[index]];
  }
  return points;
}
