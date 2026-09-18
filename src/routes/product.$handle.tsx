import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/SiteLayout";
import { PillButton } from "@/components/PillButton";
import { EmailCapture } from "@/components/EmailCapture";
import { fetchProduct, formatPrice } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$handle")({
  head: ({ params }) => {
    const title = params.handle.replace(/-/g, " ");
    return {
      meta: [
        { title: `${title} — plaeyard` },
        {
          name: "description",
          content: `${title} from plaeyard. simple, durable, yours. free US shipping on orders over $90.`,
        },
        { property: "og:title", content: `${title} — plaeyard` },
        { property: "og:description", content: `${title} from plaeyard. simple, durable, yours.` },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { handle } = Route.useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["product", handle],
    queryFn: () => fetchProduct(handle),
  });

  const addItem = useCartStore((s) => s.addItem);
  const setOpen = useCartStore((s) => s.setOpen);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const node = data?.node;
  const variants = useMemo(() => node?.variants.edges.map((e) => e.node) ?? [], [node]);
  const variant = variants.find((v) => v.id === selectedVariantId) ?? variants[0];
  const images = node?.images.edges.map((e) => e.node) ?? [];
  const soldOut = !variant?.availableForSale;

  const handleAdd = async () => {
    if (!variant || !data) return;
    setAdding(true);
    await addItem({
      product: data,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity,
      selectedOptions: variant.selectedOptions ?? [],
    });
    setAdding(false);
    toast.success("added to your bag", { position: "top-center" });
    setOpen(true);
  };

  if (isLoading) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="aspect-[4/5] animate-pulse rounded-card bg-plum/5" />
            <div className="space-y-4">
              <div className="h-10 w-2/3 animate-pulse rounded-full bg-plum/5" />
              <div className="h-5 w-1/4 animate-pulse rounded-full bg-plum/5" />
            </div>
          </div>
        </div>
      </SiteLayout>
    );
  }

  if (!node) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <h1 className="text-display text-4xl text-plum">we couldn't find that one.</h1>
          <PillButton asChild variant="primary" className="mt-8">
            <Link to="/shop">shop all</Link>
          </PillButton>
        </div>
      </SiteLayout>
    );
  }

  const colorOption = node.options.find((o) => o.name.toLowerCase() === "color")
    ?? node.options.find((o) => o.values.length > 1)
    ?? node.options[0];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="overflow-hidden rounded-card bg-plum/5 shadow-card">
              {images[activeImage] ? (
                <img
                  src={images[activeImage].url}
                  alt={images[activeImage].altText ?? node.title}
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center text-sm text-plum/40">
                  no image
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={image.url}
                    onClick={() => setActiveImage(index)}
                    aria-label={`View image ${index + 1}`}
                    className={cn(
                      "size-20 shrink-0 overflow-hidden rounded-[14px] ring-1 transition-all",
                      index === activeImage ? "ring-2 ring-plum" : "ring-plum/10",
                    )}
                  >
                    <img
                      src={image.url}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:pt-6">
            <h1 className="text-display text-4xl text-plum sm:text-5xl">{node.title}</h1>
            <p className="mt-3 text-xl font-bold text-plum">
              {variant
                ? formatPrice(variant.price.amount, variant.price.currencyCode)
                : formatPrice(
                    node.priceRange.minVariantPrice.amount,
                    node.priceRange.minVariantPrice.currencyCode,
                  )}
            </p>

            {node.description && (
              <p className="mt-6 text-sm leading-relaxed text-plum/70">{node.description}</p>
            )}

            {colorOption && colorOption.values.length > 1 && (
              <div className="mt-8">
                <p className="label-caps text-[10px] text-plum/50">{colorOption.name}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={cn(
                        "label-caps rounded-full px-4 py-2 text-[10px] transition-colors",
                        v.id === variant?.id
                          ? "bg-plum text-cream"
                          : "bg-plum/5 text-plum hover:bg-plum/10",
                        !v.availableForSale && "opacity-45",
                      )}
                    >
                      {v.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8">
              <p className="label-caps text-[10px] text-plum/50">quantity</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-plum/5 p-1.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex size-8 items-center justify-center rounded-full text-plum hover:bg-plum/10"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold text-plum">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex size-8 items-center justify-center rounded-full text-plum hover:bg-plum/10"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            <div className="mt-8">
              {soldOut ? (
                <div className="rounded-card bg-blush/30 p-6">
                  <p className="label-caps text-[10px] text-plum/60">COMING SOON</p>
                  <h2 className="text-display mt-2 text-2xl text-plum">
                    tell me when it's here.
                  </h2>
                  <EmailCapture
                    tags={[`notify-${node.handle}`]}
                    buttonLabel="notify me"
                    className="mt-4"
                  />
                </div>
              ) : (
                <PillButton
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={handleAdd}
                  disabled={adding || !variant}
                >
                  {adding ? <Loader2 className="size-4 animate-spin" /> : "add to cart"}
                </PillButton>
              )}
            </div>

            <p className="mt-6 text-xs text-plum/50">free US shipping on orders over $90</p>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
