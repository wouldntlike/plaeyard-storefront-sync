import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  colorSlug,
  expandColorCards,
  fetchProducts,
  formatPrice,
  splitDescription,
  type ShopifyProduct,
} from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { EmailCapture } from "@/components/EmailCapture";

/**
 * rhode-style product rail: centred lowercase title, then a sideways-scrolling
 * row of grey tiles with a big product-type word, the shot centred, and
 * NAME / price / one-line descriptor along the bottom.
 */
export function ProductRail({
  title,
  filter,
}: {
  title: string;
  filter: (product: ShopifyProduct) => boolean;
}) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => fetchProducts(50),
  });
  const products = expandColorCards(data ?? []).filter(filter);
  const scroller = useRef<HTMLDivElement>(null);

  const nudge = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (!isLoading && !isError && products.length === 0) return null;

  return (
    <section className="pt-16 pb-4 sm:pt-20">
      <h2 className="section-title text-center text-plum">{title}</h2>

      <div className="relative mt-8 sm:mt-10">
        {isLoading ? (
          <div className="no-scrollbar flex gap-4 overflow-hidden px-3 sm:gap-6 sm:px-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="frame aspect-[4/5] w-[82vw] shrink-0 animate-pulse bg-tile sm:w-[400px]"
              />
            ))}
          </div>
        ) : isError ? (
          <p className="px-4 text-center text-sm text-plum/60">
            couldn't load products right now. please refresh.
          </p>
        ) : (
          <>
            <div
              ref={scroller}
              className="no-scrollbar flex snap-x snap-mandatory scroll-px-3 gap-4 overflow-x-auto px-3 sm:scroll-px-4 sm:gap-6 sm:px-4"
            >
              {products.map((product) => (
                <RailCard key={product.node.id} product={product} />
              ))}
            </div>
            {products.length > 2 && (
              <>
                <RailArrow side="left" onClick={() => nudge(-1)} />
                <RailArrow side="right" onClick={() => nudge(1)} />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function RailArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous products" : "Next products"}
      className={`absolute top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/80 text-plum shadow-sm backdrop-blur transition-colors hover:bg-cream sm:flex ${
        side === "left" ? "left-7" : "right-7"
      }`}
    >
      <Icon className="size-5" />
    </button>
  );
}

// The big word in the tile's corner: what the thing *is*.
const KIND_WORDS = [
  "mat",
  "bottle",
  "shorts",
  "hoodie",
  "crew",
  "tee",
  "socks",
  "bag",
  "strap",
  "towel",
  "set",
];
function kindWord(title: string) {
  const t = title.toLowerCase();
  const hit = KIND_WORDS.find((w) => t.includes(w));
  if (hit) return hit;
  const words = t.trim().split(/\s+/);
  return words[words.length - 1] ?? t;
}

function descriptor(description: string) {
  const { tagline } = splitDescription(description);
  const cut = tagline.search(/[.](?=\s*[A-Z])|(?<=[a-z]) (?=[A-Z])/);
  return (cut > 0 ? tagline.slice(0, cut) : tagline).trim().toLowerCase();
}

/**
 * The colour along a photo's edges, so the card can be painted the same colour
 * and the shot sits in it with no visible box. Falls back to null (card keeps
 * its grey) if the image can't be read.
 */
function useEdgeColor(url: string | undefined) {
  const [color, setColor] = useState<string | null>(null);
  useEffect(() => {
    if (!url) return;
    let alive = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const size = 48;
        const c = document.createElement("canvas");
        c.width = size;
        c.height = size;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, size, size);
        const d = ctx.getImageData(0, 0, size, size).data;
        // Background pixels along all four edges (skip anything dark: that's product).
        const bg: [number, number, number][] = [];
        for (let i = 0; i < size; i++) {
          for (const [x, y] of [
            [i, 0],
            [i, size - 1],
            [0, i],
            [size - 1, i],
          ] as const) {
            const k = (y * size + x) * 4;
            const px: [number, number, number] = [d[k] ?? 0, d[k + 1] ?? 0, d[k + 2] ?? 0];
            if (px[0] + px[1] + px[2] > 3 * 185) bg.push(px);
          }
        }
        if (!bg.length) return;
        // Pick a shade at the darker end of the backdrop: with mix-blend "darken"
        // every lighter backdrop pixel then takes the card colour, so the photo's
        // own background disappears into the card.
        bg.sort((p, q) => p[0] + p[1] + p[2] - (q[0] + q[1] + q[2]));
        const [r, g, b] = bg[Math.floor(bg.length * 0.15)]!;
        if (alive)
          setColor(`rgb(${Math.max(0, r - 3)},${Math.max(0, g - 3)},${Math.max(0, b - 3)})`);
      } catch {
        /* cross-origin read blocked: keep the default tile colour */
      }
    };
    img.src = url;
    return () => {
      alive = false;
    };
  }, [url]);
  return color;
}

function RailCard({ product }: { product: ShopifyProduct }) {
  const node = product.node;
  const image = node.images.edges[0]?.node;
  const edge = useEdgeColor(image?.url);
  const cardVariant = product.cardVariantId
    ? node.variants.edges.find((v) => v.node.id === product.cardVariantId)?.node
    : undefined;
  const variant =
    cardVariant ??
    node.variants.edges.find((v) => v.node.availableForSale)?.node ??
    node.variants.edges[0]?.node;
  const linkSearch = cardVariant ? { color: colorSlug(cardVariant.title) } : {};
  const soldOut = !node.availableForSale;

  const addItem = useCartStore((s) => s.addItem);
  const setOpen = useCartStore((s) => s.setOpen);
  const [adding, setAdding] = useState(false);
  const [notify, setNotify] = useState(false);

  const handleAdd = async () => {
    if (!variant) return;
    setAdding(true);
    await addItem({
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions ?? [],
    });
    setAdding(false);
    toast.success(`${node.title.trim().toLowerCase()} added to your bag`, {
      position: "top-center",
    });
    setOpen(true);
  };

  const line = descriptor(node.description);

  return (
    <article
      className="group frame relative flex w-[82vw] shrink-0 snap-start flex-col bg-tile text-plum transition-colors duration-300 sm:w-[400px]"
      style={edge ? { backgroundColor: edge } : undefined}
    >
      <Link
        to="/product/$handle"
        params={{ handle: node.handle }}
        search={linkSearch}
        className="flex flex-1 flex-col"
      >
        <div className="flex items-start justify-between p-6 pb-0">
          <span className="text-display text-[2.6rem] leading-none font-black lowercase sm:text-5xl">
            {kindWord(node.title)}
          </span>
          {soldOut && (
            <span className="rounded-full bg-plum px-2.5 py-1 text-[10px] font-bold text-cream">
              coming soon
            </span>
          )}
        </div>

        <div className="relative mx-6 mt-2 aspect-square">
          {image ? (
            <img
              src={image.url}
              alt={image.altText ?? node.title}
              loading="lazy"
              className="size-full object-contain mix-blend-darken [clip-path:inset(1.5%_0_0_0)] transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-xs text-plum/40">
              no image
            </div>
          )}
        </div>

        <div className="mt-auto px-6 pt-4 pb-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="truncate font-sans text-sm font-bold tracking-wide uppercase">
              {node.title}
            </h3>
            <span className="shrink-0 text-sm font-bold">
              {formatPrice(
                node.priceRange.minVariantPrice.amount,
                node.priceRange.minVariantPrice.currencyCode,
              )}
            </span>
          </div>
          {line && <p className="mt-1 line-clamp-1 text-[13px] text-plum/60">{line}</p>}
        </div>
      </Link>

      {/* quick action: always on touch, on hover with a mouse */}
      <div className="absolute inset-x-6 top-[58%] transition-opacity duration-200 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
        {soldOut ? (
          notify ? (
            <EmailCapture
              tags={["notify-request", `notify-${node.handle}`]}
              buttonLabel="join"
              placeholder="your email"
              className="max-w-none"
            />
          ) : (
            <button
              onClick={() => setNotify(true)}
              className="pill-line w-full border-plum bg-cream/90 text-plum backdrop-blur hover:bg-plum hover:text-cream"
            >
              notify me
            </button>
          )
        ) : (
          <button
            onClick={handleAdd}
            disabled={adding || !variant}
            className="pill-line w-full border-plum bg-cream/90 text-plum backdrop-blur hover:bg-plum hover:text-cream disabled:opacity-60"
          >
            {adding ? <Loader2 className="size-4 animate-spin" /> : "add to bag"}
          </button>
        )}
      </div>
    </article>
  );
}
