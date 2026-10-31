import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { expandColorCards, fetchProducts } from "@/lib/shopify";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "shop all — plaeyard mats & bottles" },
      {
        name: "description",
        content:
          "browse every plaeyard mat and bottle. simple, durable gear with free US shipping over $90.",
      },
      { property: "og:title", content: "shop all — plaeyard" },
      { property: "og:description", content: "every plaeyard mat and bottle in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => fetchProducts(50),
  });

  // coming-soon items live on their own page, so shop all shows only what's buyable
  const products = expandColorCards(
    (data ?? []).filter((product) => product.node.availableForSale),
  );

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-display text-5xl text-plum sm:text-6xl">shop all</h1>
        <p className="mt-3 max-w-md text-sm text-plum/60">
          out plae yourself&nbsp;
        </p>

        {isLoading ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[420px] animate-pulse rounded-card bg-plum/5" />
            ))}
          </div>
        ) : isError ? (
          <p className="mt-10 text-sm text-plum/60">couldn't load products right now.</p>
        ) : products.length === 0 ? (
          <p className="mt-10 text-sm text-plum/60">No products found</p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
