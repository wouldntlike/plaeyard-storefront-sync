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
    copy: "get dressed to Plae. ",
    to: "/collection/$handle" as const,
    params: { handle: "clothing" },
    tone: "blush",
  },
];

const TONE = {
  blush: {
    surface: "bg-blush hover:bg-plum",
    arrow: "text-plum group-hover:text-cream",
    title: "text-plum group-hover:text-cream",
    copy: "text-plum/70 group-hover:text-cream/80",
  },
  plum: {
    surface: "bg-plum hover:bg-blush",
    arrow: "text-cream group-hover:text-plum",
    title: "text-cream group-hover:text-plum",
    copy: "text-cream/60 group-hover:text-plum/70",
  },
} as const;

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <div className="flex flex-col gap-4">
        {TILES.map((tile) => {
          const tone = TONE[tile.tone];
          return (
            <Link
              key={tile.title}
              to={tile.to}
              params={tile.params}
              className={`group relative flex min-h-[225px] sm:min-h-[270px] flex-col justify-end overflow-hidden rounded-card p-8 shadow-card transition-[background-color,box-shadow] duration-300 hover:shadow-card-hover ${tone.surface}`}
            >
              <ArrowUpRight
                className={`absolute top-6 right-6 size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${tone.arrow}`}
              />
              <h3 className={`text-display text-4xl sm:text-5xl ${tone.title}`}>{tile.title}</h3>
              <p className={`mt-2 text-sm ${tone.copy}`}>{tile.copy}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
