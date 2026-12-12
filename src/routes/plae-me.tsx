import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/plae-me")({
  head: () => ({
    meta: [
      { title: "plae me? · plaeyard" },
      { name: "description", content: "scratch off your plaeyard surprise." },
      { property: "og:title", content: "plae me? · plaeyard" },
      { property: "og:description", content: "scratch off your plaeyard surprise." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlaeMe,
});

function PlaeMe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    const styles = getComputedStyle(document.documentElement);
    ctx.fillStyle = styles.getPropertyValue("--color-blush").trim() || "#E395A6";
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = styles.getPropertyValue("--color-plum").trim() || "#381521";
    ctx.font = "bold 22px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("scratch here ✦", rect.width / 2, rect.height / 2);
    ctx.globalCompositeOperation = "destination-out";
  }, []);

  const scratch = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || revealed) return;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, 22, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 16) if (data[i] === 0) clear++;
    if (clear / (data.length / 16) > 0.5) setRevealed(true);
  };

  return (
    <SiteLayout>
      <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center sm:py-24">
        <h1 className="inline-block rounded-full bg-plum px-8 py-4 text-display text-3xl font-bold text-blush shadow-card transition-colors duration-300 hover:bg-blush hover:text-plum sm:px-12 sm:text-4xl">
          plae me?
        </h1>
        <p className="mt-3 text-plum/70">scratch to reveal your surprise.</p>

        <div className="relative mt-10 aspect-[3/2] w-full overflow-hidden rounded-[18px] bg-plum shadow-card">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6">
            <p className="label-caps text-xs text-blush/60">your surprise</p>
            <p className="text-display text-2xl font-bold text-blush sm:text-3xl">
              {`take 10% off your order\n"plae10"\n`}
            </p>
            <p className="text-sm text-blush/80">you're ready to plae.</p>
          </div>
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full touch-none cursor-pointer transition-opacity duration-700 ${
              revealed ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
            onPointerDown={(e) => {
              drawing.current = true;
              scratch(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => drawing.current && scratch(e.clientX, e.clientY)}
            onPointerUp={() => {
              drawing.current = false;
              checkProgress();
            }}
            onPointerLeave={() => {
              if (drawing.current) checkProgress();
              drawing.current = false;
            }}
          />
        </div>

        {revealed && (
          <Link
            to="/shop"
            className="mt-8 rounded-full bg-blush px-8 py-3 text-sm font-semibold text-plum"
          >
            find your next plae
          </Link>
        )}
      </section>
    </SiteLayout>
  );
}
