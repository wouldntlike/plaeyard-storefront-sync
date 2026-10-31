import { useQuery } from "@tanstack/react-query";
import { expandColorCards, fetchProducts } from "@/lib/shopify";
import { ProductCard } from "./ProductCard";

export function CollectionRow() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => fetchProducts(50),
  });

  const products = expandColorCards(
    (data ?? []).filter((product) => product.node.availableForSale),
  );

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-display text-4xl text-plum sm:text-5xl">the collection</h2>
          <span className="label-caps hidden text-[10px] text-plum/45 sm:block">scroll →</span>
        </div>
      </div>

      {isLoading ? (
        <div className="no-scrollbar mt-8 flex gap-5 overflow-x-auto px-4 sm:px-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-[420px] w-[72vw] shrink-0 animate-pulse rounded-card bg-plum/5 sm:w-72"
            />
          ))}
        </div>
      ) : isError ? (
        <p className="mt-8 px-4 text-sm text-plum/60 sm:px-6">
          couldn't load products right now. please refresh.
        </p>
      ) : products.length === 0 ? (
        <p className="mt-8 px-4 text-sm text-plum/60 sm:px-6">No products found</p>
      ) : (
        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:px-6">
          {products.map((product) => (
            <ProductCard
              key={product.node.id}
              product={product}
              hideDescription={product.node.handle === "foundation-mat"}
              className="w-[78vw] shrink-0 snap-start sm:w-72"
            />
          ))}
        </div>
      )}
    </section>
  );
}
