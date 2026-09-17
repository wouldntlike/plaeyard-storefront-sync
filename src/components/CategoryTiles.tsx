import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const TILES = [
  { title: "mats", handle: "mats", copy: "your foundation to Plae" },
  { title: "water bottles", handle: "water-bottles", copy: "coming soon." },
];

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {TILES.map((tile, index) => (
          <Link
            key={tile.handle}
            to="/collection/$handle"
            params={{ handle: tile.handle }}
            className="group relative flex min-h-[420px] sm:min-h-[520px] flex-col justify-end overflow-hidden rounded-card p-8 shadow-card transition-shadow hover:shadow-card-hover"
            style={{
              backgroundColor: index === 0 ? "var(--blush)" : "var(--plum)",
            }}
          >
            <ArrowUpRight
              className={`absolute top-6 right-6 size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                index === 0 ? "text-plum" : "text-cream"
              }`}
            />
            <h3
              className={`text-display text-4xl sm:text-5xl ${index === 0 ? "text-plum" : "text-cream"}`}
            >
              {tile.title}
            </h3>
            <p className={`mt-2 text-sm ${index === 0 ? "text-plum/70" : "text-cream/60"}`}>
              {tile.copy}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
