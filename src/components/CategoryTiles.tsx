import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

type Tile = {
  title: string;
  copy: string;
  to: "/product/$handle" | "/collection/$handle";
  params: { handle: string };
  tone: "blush" | "plum";
};

const TILES: Tile[] = [
  {
    title: "mats",
    copy: "your foundation to Plae",
    to: "/product/$handle" as const,
    params: { handle: "foundation-mat" },
    tone: "blush",
  },
  {
    title: "water bottles",
    copy: "made for your next Plae.",
    to: "/collection/$handle" as const,
    params: { handle: "water-bottles" },
    tone: "plum",
  },
  {
    title: "clothing",
    copy: "something to feel good in. ",
    to: "/collection/$handle" as const,
    params: { handle: "clothing" },
    tone: "blush",
  },
];

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <div className="flex flex-col gap-4">
        {TILES.map((tile) => (
          <Link
            key={tile.title}
            to={tile.to}
            params={tile.params}
            className="group relative flex min-h-[225px] sm:min-h-[270px] flex-col justify-end overflow-hidden rounded-card p-8 shadow-card transition-shadow hover:shadow-card-hover"
            style={{
              backgroundColor: tile.tone === "blush" ? "var(--blush)" : "var(--plum)",
            }}
          >
            <ArrowUpRight
              className={`absolute top-6 right-6 size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                tile.tone === "blush" ? "text-plum" : "text-cream"
              }`}
            />
            <h3
              className={`text-display text-4xl sm:text-5xl ${
                tile.tone === "blush" ? "text-plum" : "text-cream"
              }`}
            >
              {tile.title}
            </h3>
            <p
              className={`mt-2 text-sm ${
                tile.tone === "blush" ? "text-plum/70" : "text-cream/60"
              }`}
            >
              {tile.copy}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
