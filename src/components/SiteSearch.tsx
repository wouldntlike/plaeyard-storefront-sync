import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { colorLabel, colorSlug, expandColorCards, fetchProducts } from "@/lib/shopify";
import { matchesKeywords, matchingProducts, SEARCH_PAGES } from "@/lib/site-search";

export function SiteSearch({
  onOpen,
  variant = "icon",
  className,
}: {
  onOpen: () => void;
  /** "text" renders an uppercase SEARCH link (desktop nav), "icon" a magnifier. */
  variant?: "icon" | "text";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => fetchProducts(50),
    enabled: open,
  });
  const products = matchingProducts(expandColorCards(data ?? []), query);
  const pages = SEARCH_PAGES.filter((page) =>
    matchesKeywords(`${page.title} ${page.keywords}`, query),
  );
  const hasQuery = query.trim().length > 0;

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (value) {
          setQuery("");
          onOpen();
        }
      }}
    >
      <DialogTrigger asChild>
        {variant === "text" ? (
          <button type="button" className={className ?? "nav-link"}>
            search
          </button>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Search"
            className={className ?? "size-10 rounded-full text-plum hover:bg-plum/5"}
          >
            <Search />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="w-[calc(100%-2rem)] max-w-xl rounded-lg border-plum/10 bg-cream text-plum"
      >
        <DialogTitle className="text-display text-2xl">search plaeyard</DialogTitle>
        <form onSubmit={(event) => event.preventDefault()} role="search">
          <label htmlFor="site-search" className="sr-only">
            search products and pages
          </label>
          <div className="flex items-center gap-3 border-b border-plum/30 py-3">
            <Search className="size-5 shrink-0 text-plum/60" />
            <input
              id="site-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="search products and pages"
              autoComplete="off"
              className="w-full min-w-0 bg-transparent text-base text-plum outline-none placeholder:text-plum/50"
            />
          </div>
        </form>
        <div
          className="max-h-[55vh] overflow-y-auto"
          aria-live="polite"
          aria-busy={hasQuery && isLoading}
        >
          {!hasQuery ? (
            <nav className="grid gap-1">
              {SEARCH_PAGES.slice(0, 5).map((page) => (
                <SearchPageLink key={page.to} page={page} onSelect={() => setOpen(false)} />
              ))}
            </nav>
          ) : (
            <>
              {products.length > 0 && <h2 className="mb-2 text-sm font-bold">products</h2>}
              {products.map((product) => {
                const variant = product.node.variants.edges.find(
                  (edge) => edge.node.id === product.cardVariantId,
                )?.node;
                const image = product.node.images.edges[0]?.node;
                return (
                  <Link
                    key={product.node.id}
                    to="/product/$handle"
                    params={{ handle: product.node.handle }}
                    search={variant ? { color: colorSlug(variant.title) } : {}}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-blush/20"
                  >
                    {image && (
                      <img
                        src={image.url}
                        alt={image.altText ?? product.node.title}
                        className="size-14 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <span className="min-w-0 flex-1 text-sm lowercase">
                      {product.node.title}
                      {variant && (
                        <span className="block text-xs text-plum/60">
                          {colorLabel(variant.title)}
                        </span>
                      )}
                      {!product.node.availableForSale && (
                        <span className="block text-xs text-plum/60">coming soon</span>
                      )}
                    </span>
                    <ArrowUpRight className="size-4 shrink-0" />
                  </Link>
                );
              })}
              {isLoading && <p className="py-3 text-sm text-plum/60">searching products…</p>}
              {isError && (
                <div className="py-3 text-sm">
                  <p>couldn't load products right now.</p>
                  <Button variant="link" onClick={() => refetch()}>
                    try again
                  </Button>
                </div>
              )}
              {pages.length > 0 && <h2 className="mt-4 mb-2 text-sm font-bold">pages</h2>}
              {pages.map((page) => (
                <SearchPageLink key={page.to} page={page} onSelect={() => setOpen(false)} />
              ))}
              {!isLoading && !isError && products.length === 0 && pages.length === 0 && (
                <p className="py-4 text-sm text-plum/60">no matches found for “{query}”.</p>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function SearchPageLink({
  page,
  onSelect,
}: {
  page: (typeof SEARCH_PAGES)[number];
  onSelect: () => void;
}) {
  const className =
    "flex items-center justify-between rounded-lg px-3 py-3 text-sm hover:bg-blush/20";
  const children = (
    <>
      {page.title}
      <ArrowUpRight className="size-4" />
    </>
  );
  switch (page.to) {
    case "/collection/mats":
    case "/collection/water-bottles":
    case "/collection/clothing":
    case "/collection/coming-soon":
      return (
        <Link
          to="/collection/$handle"
          params={{ handle: page.to.split("/").at(-1) ?? "" }}
          onClick={onSelect}
          className={className}
        >
          {children}
        </Link>
      );
    default:
      return (
        <Link to={page.to} onClick={onSelect} className={className}>
          {children}
        </Link>
      );
  }
}
