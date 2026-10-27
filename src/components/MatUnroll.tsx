import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * scroll-linked "yoga mat unrolling" reveal.
 * as the section scrolls into view the content unrolls downward from a rolled
 * edge at the top, like a mat being rolled out on the floor.
 */
export function MatUnroll({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts unrolling when the top edge enters the lower part of the screen
      const start = vh * 0.92;
      const end = Math.max(vh * 0.25, start - rect.height - vh * 0.2);
      const p = (start - rect.top) / Math.max(start - end, 1);
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const p = progress;
  const hidden = (1 - p) * 100;

  return (
    <div ref={wrapRef} className="relative" style={{ perspective: "1400px" }}>
      <div
        style={{
          clipPath: `inset(0 0 ${hidden}% 0 round 18px)`,
          transform: `rotateX(${(1 - p) * 26}deg) scale(${0.965 + p * 0.035})`,
          transformOrigin: "top center",
          opacity: 0.35 + p * 0.65,
          willChange: "clip-path, transform",
        }}
      >
        {children}
      </div>
    </div>
  );
}
