import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import wordmarkAsset from "@/assets/plaeyard-wordmark.png.asset.json";
import { useCartStore } from "@/stores/cartStore";
import { fetchProducts, formatPrice, type ShopifyProduct } from "@/lib/shopify";
import { MarqueeBar } from "./MarqueeBar";

const MENU_LINKS = [
  { label: "about", to: "/about" },
  { label: "shipping & returns", to: "/shipping-returns" },
  { label: "order support", to: "/order-support" },
];

const COMING_TO_PLAE_HANDLE = "plae-bottle-1";
const COMMUNITY_HANDLE = "plae-short";


export function SiteHeader() {
  const items = useCartStore((s) => s.items);
  const setOpen = useCartStore((s) => s.setOpen);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement>(null);

  const { data } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => fetchProducts(10),
  });
  const products = (data ?? []).slice(0, 4);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  const closeAndGo = (to: string) => {
    setMenuOpen(false);
    navigate({ to });
  };

  return (
    <div className="sticky top-0 z-50" ref={panelRef} data-site-header>
      <MarqueeBar />
      <header className="border-b border-plum/10 bg-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex flex-1 items-center">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex size-10 items-center justify-center rounded-full text-plum transition-colors hover:bg-plum/5"
            >
              {menuOpen ? <X className="size-[20px]" /> : <Menu className="size-[20px]" />}
            </button>
          </div>

          <Link to="/" className="shrink-0" aria-label="plaeyard home">
            <img
              src={wordmarkAsset.url}
              alt="plaeyard"
              width={1920}
              height={537}
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <div className="flex flex-1 items-center justify-end gap-1">
            <Link
              to="/shop"
              aria-label="Search"
              className="flex size-10 items-center justify-center rounded-full text-plum transition-colors hover:bg-plum/5"
            >
              <Search className="size-[18px]" />
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open cart"
              className="relative flex size-10 items-center justify-center rounded-full text-plum transition-colors hover:bg-plum/5"
            >
              <ShoppingBag className="size-[18px]" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-0.5 flex size-4 items-center justify-center rounded-full bg-blush text-[9px] font-bold text-plum">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* dropdown panel */}
        <div
          className={`absolute inset-x-0 top-full overflow-hidden rounded-b-3xl border-b border-plum/10 bg-cream/95 shadow-[0_20px_32px_-14px_rgba(227,149,166,0.5)] backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out ${
            menuOpen ? "max-h-[80vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 pt-4 pb-6 sm:px-6">
            {/* products */}
            <div className="flex flex-col gap-3">
              <ShopAllRow onGo={closeAndGo} />
              {products
                .filter((product) => product.node.handle !== "foundation-mat")
                .map((product) =>
                  product.node.handle === COMING_TO_PLAE_HANDLE ? (
                    <ComingToPlaeRow
                      key={product.node.id}
                      product={product}
                      onGo={closeAndGo}
                    />
                  ) : product.node.handle === COMMUNITY_HANDLE ? (
                    <CommunityRow key={product.node.id} onGo={closeAndGo} />
                  ) : (
                    <MenuProductRow key={product.node.id} product={product} onGo={closeAndGo} />
                  ),
                )}

              {products.length === 0 && (
                <div className="flex flex-col gap-3">
                  {[0, 1].map((i) => (
                    <div key={i} className="h-20 animate-pulse rounded-2xl bg-plum/5" />
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-wrap justify-start gap-3">
              <button
                onClick={() => closeAndGo("/plae-me")}
                className="label-caps rounded-full border border-plum/30 bg-transparent px-10 py-3 text-[11px] text-plum transition-colors hover:bg-plum hover:text-cream"
              >
                PLAE ME?
              </button>
              <button
                onClick={() => closeAndGo("/find-your-plae")}
                className="label-caps rounded-full border border-plum/30 bg-transparent px-10 py-3 text-[11px] text-plum transition-colors hover:bg-plum hover:text-cream"
              >
                FIND YOUR PLAE?
              </button>
            </div>

            <div className="mt-6 border-t border-plum/10 pt-5">
              <nav className="flex flex-col gap-4">
                {MENU_LINKS.map((link) => (
                  <button
                    key={link.to}
                    onClick={() => closeAndGo(link.to)}
                    className="label-caps text-left text-[11px] text-plum transition-opacity hover:opacity-60"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

function MenuProductRow({
  product,
  onGo,
}: {
  product: ShopifyProduct;
  onGo: (to: string) => void;
}) {
  const node = product.node;
  const image = node.images.edges[0]?.node.url;
  const soldOut = !node.availableForSale;
  const price = formatPrice(
    node.priceRange.minVariantPrice.amount,
    node.priceRange.minVariantPrice.currencyCode,
  );

  return (
    <button
      onClick={() => onGo(`/product/${node.handle}`)}
      className="group flex w-full items-center gap-4 rounded-2xl bg-white/80 p-3 text-left shadow-sm transition-[background-color,color,box-shadow] duration-300 hover:bg-plum hover:shadow-md"
    >
      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-cream">
        {image ? (
          <img src={image} alt={node.title} className="size-full object-cover" loading="lazy" />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="label-caps text-[11px] text-plum group-hover:text-cream">{node.title.toLowerCase()}</p>
        <p className="mt-0.5 truncate text-xs text-plum/60 group-hover:text-cream/70">
          {soldOut ? "coming soon" : price}
        </p>
      </div>
      {soldOut && (
        <span className="label-caps shrink-0 rounded-full bg-blush px-3 py-1 text-[9px] text-plum">
          coming soon
        </span>
      )}
    </button>
  );
}

function ComingToPlaeRow({
  product,
  onGo,
}: {
  product: ShopifyProduct;
  onGo: (to: string) => void;
}) {
  const node = product.node;
  return (
    <button
      onClick={() => onGo(`/product/${node.handle}`)}
      className="group flex w-full items-center gap-4 rounded-2xl bg-blush-soft px-4 py-4 text-left shadow-sm transition-[background-color,color,box-shadow] duration-300 hover:bg-plum hover:shadow-md"
    >
      <div className="min-w-0 flex-1">
        <p className="label-caps text-[11px] text-plum group-hover:text-cream">coming to plae</p>
        <p className="mt-1 truncate text-xs text-plum/70 group-hover:text-cream/80">
          plae in progress 
        </p>
      </div>
      <span className="label-caps shrink-0 rounded-full bg-plum px-3 py-1 text-[9px] text-blush ring-1 ring-blush/40">
        coming soon
      </span>
    </button>
  );
}


function CommunityRow({ onGo }: { onGo: (to: string) => void }) {
  return (
    <button
      onClick={() => onGo("/community")}
      className="group w-full rounded-2xl bg-blush-soft px-4 py-4 text-left shadow-sm transition-[background-color,color,box-shadow] duration-300 hover:bg-plum hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <p className="label-caps min-w-0 flex-1 truncate text-[11px] text-plum group-hover:text-cream">
          community
        </p>
        <span className="label-caps shrink-0 rounded-full bg-plum px-3 py-1 text-[9px] text-blush ring-1 ring-blush/40">
          coming soon
        </span>
      </div>
      <p className="mt-1 truncate text-xs text-plum/70 group-hover:text-cream/80">
        upcoming community events
      </p>
    </button>
  );
}

function ShopAllRow({ onGo }: { onGo: (to: string) => void }) {

  return (
    <button
      onClick={() => onGo("/shop")}
      className="group w-full rounded-2xl bg-blush-soft px-4 py-4 text-left shadow-sm transition-[background-color,color,box-shadow] duration-300 hover:bg-plum hover:shadow-md"
    >
      <p className="label-caps text-[11px] text-plum group-hover:text-cream">shop all</p>
      <p className="mt-1 truncate text-xs text-plum/70 group-hover:text-cream/80">
        find something for your next plae
      </p>
    </button>
  );
}
