import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductCard } from "@/components/ProductCard";
import { PillButton } from "@/components/PillButton";
import { fetchCollection } from "@/lib/shopify";

export const Route = createFileRoute("/collection/$handle")({
  head: ({ params }) => {
    const title = params.handle.replace(/-/g, " ");
    return {
      meta: [
        { title: `${title} — plaeyard` },
        {
          name: "description",
          content: `shop the plaeyard ${title} collection. simple, durable gear with free US shipping over $90.`,
        },
        { property: "og:title", content: `${title} — plaeyard` },
        { property: "og:description", content: `shop the plaeyard ${title} collection.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { handle } = Route.useParams();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["collection", handle],
    queryFn: () => fetchCollection(handle),
  });

  const title = data?.title ?? handle.replace(/-/g, " ");
  const products = data?.products ?? [];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-display text-5xl text-plum sm:text-6xl">{title.toLowerCase()}</h1>
        {data?.description && (
          <p className="mt-3 max-w-md text-sm text-plum/60">{data.description}</p>
        )}

        {isLoading ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[420px] animate-pulse rounded-card bg-plum/5" />
            ))}
          </div>
        ) : isError ? (
          <p className="mt-10 text-sm text-plum/60">couldn't load this collection right now.</p>
        ) : products.length === 0 ? (
          <div className="mt-10">
            <p className="text-sm text-plum/60">No products found</p>
            <PillButton asChild variant="primary" className="mt-6">
              <Link to="/shop">shop all</Link>
            </PillButton>
          </div>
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
