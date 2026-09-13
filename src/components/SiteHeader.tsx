import { Link } from "@tanstack/react-router";
import { Search, User, ShoppingBag } from "lucide-react";
import wordmarkAsset from "@/assets/plaeyard-wordmark.png.asset.json";
import { useCartStore } from "@/stores/cartStore";
import { MarqueeBar } from "./MarqueeBar";

export function SiteHeader() {
  const items = useCartStore((s) => s.items);
  const setOpen = useCartStore((s) => s.setOpen);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="sticky top-0 z-50">
      <MarqueeBar />
      <header className="border-b border-plum/10 bg-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <nav className="flex flex-1 items-center gap-5">
            <Link
              to="/shop"
              className="label-caps text-[10px] text-plum transition-opacity hover:opacity-60"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="label-caps text-[10px] text-plum transition-opacity hover:opacity-60"
            >
              About
            </Link>
          </nav>

          <Link to="/" className="shrink-0" aria-label="plaeyard home">
            <img
              src={wordmarkAsset.url}
              alt="plaeyard"
              width={1920}
              height={537}
              className="h-12 w-auto sm:h-14"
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
            <a
              href="https://rttq6t-id.myshopify.com/account"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Account"
              className="flex size-10 items-center justify-center rounded-full text-plum transition-colors hover:bg-plum/5"
            >
              <User className="size-[18px]" />
            </a>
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
      </header>
    </div>
  );
}
