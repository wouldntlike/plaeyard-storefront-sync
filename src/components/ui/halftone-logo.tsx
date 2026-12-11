"use client";

// Halftone logo — adapted from the 21st "Halftone Wordmark Footer".
// Instead of setting type, it prints an image (the plaeyard wordmark PNG) as a
// field of dots: each dot is sized by how much of the logo covers its cell.
// Move across it and the dots part around the pointer on springs, warming from
// ink toward the warm colour as they're pushed off their place; click and a
// shock ring runs through the word. One 2D canvas; sleeps when nothing moves
// and pauses when off-screen. Static under prefers-reduced-motion.

import * as React from "react";

// #region halftone — pure helpers (unchanged from the original component)

/** Hex → [r, g, b] in 0–255, or null for anything that isn't #rgb / #rrggbb. */
export function hwfHex(hex: string) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((hex || "").trim());
  if (!m || !m[1]) return null;
  const h =
    m[1].length === 3
      ? m[1]
          .split("")
          .map((c) => c + c)
          .join("")
      : m[1];
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ] as const;
}

/** Dot radius for a cell coverage in [0, 1]: area-true, so tone stays even. */
export function hwfRadius(coverage: number, gap: number) {
  const c = coverage < 0 ? 0 : coverage > 1 ? 1 : coverage;
  return Math.sqrt(c) * gap * 0.56;
}

/** One spring step toward home, plus the push from a pointer at (px, py) within radius r. */
export function hwfStep(
  x: number,
  y: number,
  vx: number,
  vy: number,
  hx: number,
  hy: number,
  px: number,
  py: number,
  r: number,
) {
  const dx = x - px;
  const dy = y - py;
  const d2 = dx * dx + dy * dy;
  if (r > 0 && d2 < r * r) {
    const d = Math.sqrt(d2) + 0.001;
    const f = (1 - d / r) * 2.6;
    vx += (dx / d) * f;
    vy += (dy / d) * f;
  }
  vx = (vx + (hx - x) * 0.05) * 0.84;
  vy = (vy + (hy - y) * 0.05) * 0.84;
  return [x + vx, y + vy, vx, vy] as const;
}

/** How warm a dot is drawn: 0 at home, 1 once it is `span` px or more away. */
export function hwfWarmth(x: number, y: number, hx: number, hy: number, span: number) {
  const d = Math.hypot(x - hx, y - hy);
  return span > 0 ? Math.min(1, d / span) : 0;
}
// #endregion

export interface HalftoneLogoProps {
  /** Logo image (PNG with transparency works best). */
  src: string;
  /** Accessible name for the logo. */
  alt: string;
  /** Width ÷ height of the logo image, so the box can size itself before it loads. */
  aspect: number;
  /** Dot colour at rest. */
  ink?: string;
  /** Colour a dot warms toward as it is pushed. */
  warm?: string;
  /** Distance between dot centres, in CSS px. */
  dotGap?: number;
  /** How far the pointer pushes, in CSS px. */
  radius?: number;
  /** Pointer and click response. */
  interactive?: boolean;
  className?: string;
}

export function HalftoneLogo({
  src,
  alt,
  aspect,
  ink = "#36151c",
  warm = "#e395a6",
  dotGap = 6,
  radius = 80,
  interactive = true,
  className = "",
}: HalftoneLogoProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const opts = React.useRef({ ink, warm, dotGap, radius, interactive });
  opts.current = { ink, warm, dotGap, radius, interactive };

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inkRgb = hwfHex(opts.current.ink) ?? [54, 21, 28];
    const warmRgb = hwfHex(opts.current.warm) ?? [227, 149, 166];

    let w = 0;
    let h = 0;
    let dpr = 1;
    let px = -1e5;
    let py = -1e5;
    let raf = 0;
    let visible = true;
    let awake = true;
    let alive = true;
    let ring = { x: 0, y: 0, t: -1 };
    // Flat array: x, y, vx, vy, hx, hy, r per dot.
    let dots = new Float32Array(0);
    let count = 0;

    const logo = new Image();
    logo.decoding = "async";
    logo.src = src;

    const layout = () => {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!logo.complete || !logo.naturalWidth) return;

      // Draw the logo once onto a 1× mask, fitted to the box.
      const mask = document.createElement("canvas");
      mask.width = w;
      mask.height = h;
      const m = mask.getContext("2d", { willReadFrequently: true });
      if (!m) return;
      const scale = Math.min(w / logo.naturalWidth, h / logo.naturalHeight);
      const dw = logo.naturalWidth * scale;
      const dh = logo.naturalHeight * scale;
      m.drawImage(logo, (w - dw) / 2, (h - dh) / 2, dw, dh);
      const img = m.getImageData(0, 0, w, h).data;

      const gap = Math.max(3, opts.current.dotGap);
      const cols = Math.ceil(w / gap);
      const rows = Math.ceil(h / gap);
      const tmp: number[] = [];
      for (let gy = 0; gy < rows; gy++) {
        for (let gx = 0; gx < cols; gx++) {
          // Coverage: average alpha over a 3×3 sample of the cell.
          let sum = 0;
          for (let sy = 0; sy < 3; sy++) {
            for (let sx = 0; sx < 3; sx++) {
              const x = Math.min(w - 1, Math.floor(gx * gap + ((sx + 0.5) * gap) / 3));
              const y = Math.min(h - 1, Math.floor(gy * gap + ((sy + 0.5) * gap) / 3));
              sum += img[(y * w + x) * 4 + 3] ?? 0;
            }
          }
          const cov = sum / (9 * 255);
          if (cov < 0.06) continue;
          const hx = gx * gap + gap / 2;
          const hy = gy * gap + gap / 2;
          tmp.push(hx, hy, 0, 0, hx, hy, hwfRadius(cov, gap));
        }
      }
      dots = new Float32Array(tmp);
      count = tmp.length / 7;
      awake = true;
    };

    const draw = (now: number) => {
      const o = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const r = o.interactive && !reduced ? Math.max(0, o.radius) : 0;
      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.9;
      let moving = false;

      for (let i = 0; i < count; i++) {
        const j = i * 7;
        let x = dots[j]!;
        let y = dots[j + 1]!;
        let vx = dots[j + 2]!;
        let vy = dots[j + 3]!;
        const hx = dots[j + 4]!;
        const hy = dots[j + 5]!;
        if (!reduced) {
          if (ringAge < 900) {
            const dx = hx - ring.x;
            const dy = hy - ring.y;
            const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
            const band = 1 - Math.min(1, Math.abs(d - ringR) / 26);
            if (band > 0) {
              const f = band * 3.2 * (1 - ringAge / 900);
              vx += (dx / d) * f;
              vy += (dy / d) * f;
            }
          }
          [x, y, vx, vy] = hwfStep(x, y, vx, vy, hx, hy, px, py, r);
          if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) {
            moving = true;
          } else {
            x = hx;
            y = hy;
            vx = 0;
            vy = 0;
          }
          dots[j] = x;
          dots[j + 1] = y;
          dots[j + 2] = vx;
          dots[j + 3] = vy;
        }
        const k = hwfWarmth(x, y, hx, hy, 28);
        ctx.fillStyle =
          k > 0.02
            ? `rgb(${Math.round(inkRgb[0] + (warmRgb[0] - inkRgb[0]) * k)},${Math.round(
                inkRgb[1] + (warmRgb[1] - inkRgb[1]) * k,
              )},${Math.round(inkRgb[2] + (warmRgb[2] - inkRgb[2]) * k)})`
            : o.ink;
        ctx.beginPath();
        ctx.arc(x, y, dots[j + 6]!, 0, 6.2832);
        ctx.fill();
      }
      // Sleep once everything is home and nothing is pushing.
      awake = moving || ringAge < 900 || px > -1e4;
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      draw(now);
      if (awake) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      awake = true;
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    const toLocal = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      return [e.clientX - b.left, e.clientY - b.top] as const;
    };
    const onMove = (e: PointerEvent) => {
      if (!opts.current.interactive) return;
      [px, py] = toLocal(e);
      wake();
    };
    const onLeave = () => {
      px = -1e5;
      py = -1e5;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (!opts.current.interactive || reduced) return;
      const [x, y] = toLocal(e);
      ring = { x, y, t: performance.now() };
      wake();
    };

    const relayout = () => {
      if (!alive) return;
      layout();
      draw(performance.now());
      wake();
    };
    logo.onload = relayout;
    relayout();

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);
    const ro = new ResizeObserver(relayout);
    ro.observe(root);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible) wake();
    });
    io.observe(root);

    return () => {
      alive = false;
      logo.onload = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [src, ink, warm, dotGap]);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label={alt}
      className={`relative w-full touch-pan-y ${className}`}
      style={{ aspectRatio: String(aspect) }}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block size-full" />
    </div>
  );
}
