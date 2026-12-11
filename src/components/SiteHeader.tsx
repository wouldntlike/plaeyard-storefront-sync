import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import wordmarkAsset from "@/assets/plaeyard-wordmark.png.asset.json";
import { useCartStore } from "@/stores/cartStore";
import { AnnouncementBar } from "./AnnouncementBar";
import { SiteSearch } from "./SiteSearch";

const MENU_LINKS = [
  { label: "about", to: "/about" },
  { label: "shipping & returns", to: "/shipping-returns" },
  { label: "order support", to: "/order-support" },
];

const NAV_LEFT = [
  { label: "shop", to: "/shop" },
  { label: "about", to: "/about" },
  { label: "community", to: "/community" },
] as const;

/**
 * rhode-style header: text links left, wordmark centred, search + cart right.
 * With `overlay` (homepage) it floats transparently over the hero and turns
 * solid once the page scrolls.
 */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const items = useCartStore((s) => s.items);
  const setOpen = useCartStore((s) => s.setOpen);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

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

  // transparent over the hero until scrolled or the menu opens
  const clear = overlay && !scrolled && !menuOpen;
  const tone = clear ? "text-cream" : "text-plum";

  return (
    <>
      {!overlay && <AnnouncementBar />}
      <div
        ref={panelRef}
        data-site-header
        className={`sticky top-0 z-50 ${overlay ? "-mb-16 sm:-mb-[72px]" : ""}`}
      >
        <header
          className={`transition-[background-color,box-shadow] duration-300 ${
            clear
              ? "bg-transparent"
              : "bg-cream/90 shadow-[0_1px_0_0_rgba(56,21,33,0.06)] backdrop-blur-xl"
          }`}
        >
          <div
            className={`mx-auto grid h-16 grid-cols-[1fr_auto_1fr] items-center px-5 sm:h-[72px] sm:px-9 ${tone}`}
          >
            {/* left: hamburger on mobile, text links on desktop */}
            <div className="flex items-center gap-7">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="-ml-2 flex size-10 items-center justify-center rounded-full md:hidden"
              >
                {menuOpen ? <X className="size-[20px]" /> : <Menu className="size-[20px]" />}
              </button>
              {NAV_LEFT.map((link) =>
                link.label === "shop" ? (
                  <button
                    key={link.label}
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-expanded={menuOpen}
                    className="nav-link hidden md:block"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link key={link.label} to={link.to} className="nav-link hidden md:block">
                    {link.label}
                  </Link>
                ),
              )}
            </div>

            <Link to="/" className="shrink-0" aria-label="plaeyard home">
              <img
                src={wordmarkAsset.url}
                alt="plaeyard"
                width={1920}
                height={537}
                className="h-7 w-auto sm:h-8"
              />
            </Link>

            <div className="flex items-center justify-end gap-1 md:gap-7">
              <SiteSearch
                onOpen={() => setMenuOpen(false)}
                variant="text"
                className="nav-link hidden md:block"
              />
              <SiteSearch
                onOpen={() => setMenuOpen(false)}
                className={`size-10 rounded-full md:hidden ${tone} hover:bg-transparent`}
              />
              <button onClick={() => setOpen(true)} className="nav-link hidden md:block">
                cart ({totalItems})
              </button>
              <button
                onClick={() => setOpen(true)}
                aria-label="Open cart"
                className="relative flex size-10 items-center justify-center md:hidden"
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
            className={`absolute inset-x-3 top-full overflow-hidden rounded-[14px] bg-cream shadow-[0_24px_40px_-20px_rgba(56,21,33,0.35)] transition-[max-height,opacity] duration-300 ease-out sm:inset-x-4 ${
              menuOpen ? "max-h-[80vh] opacity-100" : "pointer-events-none max-h-0 opacity-0"
            }`}
          >
            <div className="px-4 pt-4 pb-6 sm:px-6">
              <div className="flex flex-col gap-3">
                <ShopAllRow onGo={closeAndGo} />
                <ComingToPlaeRow onGo={closeAndGo} />
                <CommunityRow onGo={closeAndGo} />
              </div>

              <div className="mt-4 flex flex-wrap justify-start gap-3 text-plum">
                <button
                  onClick={() => closeAndGo("/plae-me")}
                  className="pill-line hover:bg-plum hover:text-cream"
                >
                  plae me?
                </button>
                <button
                  onClick={() => closeAndGo("/find-your-plae")}
                  className="pill-line hover:bg-plum hover:text-cream"
                >
                  find your plae?
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-4 rounded-[12px] bg-tile px-5 py-6">
                {MENU_LINKS.map((link) => (
                  <button
                    key={link.to}
                    onClick={() => closeAndGo(link.to)}
                    className="nav-link text-left text-plum"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </header>
      </div>
    </>
  );
}

function ComingToPlaeRow({ onGo }: { onGo: (to: string) => void }) {
  return (
    <button
      onClick={() => onGo("/collection/coming-soon")}
      className="group flex w-full items-center gap-4 rounded-[12px] bg-tile px-4 py-4 text-left transition-colors duration-300 hover:bg-plum"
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
      className="group w-full rounded-[12px] bg-tile px-4 py-4 text-left transition-colors duration-300 hover:bg-plum"
    >
      <p className="label-caps truncate text-[11px] text-plum group-hover:text-cream">
        COMMUNITY EVENTS
      </p>
      <p className="mt-1 truncate text-xs text-plum/70 group-hover:text-cream/80">
        come plae with us
      </p>
    </button>
  );
}

function ShopAllRow({ onGo }: { onGo: (to: string) => void }) {
  return (
    <button
      onClick={() => onGo("/shop")}
      className="group w-full rounded-[12px] bg-tile px-4 py-4 text-left transition-colors duration-300 hover:bg-plum"
    >
      <p className="label-caps text-[11px] text-plum group-hover:text-cream">shop all</p>
      <p className="mt-1 truncate text-xs text-plum/70 group-hover:text-cream/80">
        find something for your next plae
      </p>
    </button>
  );
}
