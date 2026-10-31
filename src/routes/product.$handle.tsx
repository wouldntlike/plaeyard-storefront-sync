import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Loader2, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/SiteLayout";
import { PillButton } from "@/components/PillButton";
import { EmailCapture } from "@/components/EmailCapture";
import {
  colorLabel,
  colorSlug,
  fetchProduct,
  formatPrice,
  splitDescriptionRich,
} from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { cn } from "@/lib/utils";

const DOT_ORDER = ["pink", "raspberry", "cream"];
const SWATCH_CLASS: Record<string, string> = {
  pink: "bg-blush",
  raspberry: "bg-plum",
  burgundy: "bg-plum",
  cream: "bg-cream",
};

export const Route = createFileRoute("/product/$handle")({
  validateSearch: (search: Record<string, unknown>): { color?: string } =>
    typeof search["color"] === "string" ? { color: search["color"] } : {},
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
  const { color } = Route.useSearch();
  const navigate = Route.useNavigate();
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
  const [detailsOpen, setDetailsOpen] = useState(false);

  const node = data?.node;
  const { taglineHtml, detailsHtml } = useMemo(
    () => splitDescriptionRich(node?.descriptionHtml, node?.description ?? ""),
    [node?.descriptionHtml, node?.description],
  );
  const variants = useMemo(() => node?.variants.edges.map((e) => e.node) ?? [], [node]);
  const variant =
    variants.find((v) => v.id === selectedVariantId) ??
    (color ? variants.find((v) => colorSlug(v.title) === color) : undefined) ??
    variants[0];
  const images = useMemo(() => {
    const all = node?.images.edges.map((e) => e.node) ?? [];
    const own = variant?.image;
    if (!own) return all;
    return [own, ...all.filter((i) => i.url !== own.url)];
  }, [node, variant]);
  useEffect(() => setActiveImage(0), [variant?.id]);
  const useDots = variants.length > 1 && handle.startsWith("plae-bottle");

  const selectVariant = (id: string) => {
    setSelectedVariantId(id);
    const v = variants.find((x) => x.id === id);
    if (useDots && v) {
      navigate({ search: { color: colorSlug(v.title) }, replace: true, resetScroll: false });
    }
  };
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

            {taglineHtml && (
              <div
                className="mt-6 text-sm leading-relaxed text-plum/70 [&_p+p]:mt-3"
                dangerouslySetInnerHTML={{ __html: taglineHtml }}
              />
            )}

            {detailsHtml && (
              <div className="mt-5 border-t border-plum/10 pt-4">
                <button
                  type="button"
                  onClick={() => setDetailsOpen((v) => !v)}
                  aria-expanded={detailsOpen}
                  aria-controls="product-details"
                  className="label-caps flex w-full items-center justify-between gap-3 text-[10px] text-plum/60 transition-colors hover:text-plum"
                >
                  <span>{detailsOpen ? "hide details" : "details"}</span>
                  <ChevronDown
                    className={cn(
                      "size-4 shrink-0 transition-transform",
                      detailsOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  id="product-details"
                  hidden={!detailsOpen}
                  className="mt-3 text-sm leading-relaxed text-plum/70 [&_li]:marker:text-plum/40 [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul>li+li]:mt-1"
                  dangerouslySetInnerHTML={{ __html: detailsHtml }}
                />
              </div>
            )}

            {useDots ? (
              <div className="mt-8">
                <p className="label-caps text-[10px] text-plum/50">
                  color — {variant ? colorLabel(variant.title) : ""}
                  {soldOut ? " (coming soon)" : ""}
                </p>
                <div className="mt-3 flex gap-3" role="radiogroup" aria-label="color">
                  {[...variants]
                    .sort(
                      (a, b) =>
                        (DOT_ORDER.indexOf(colorLabel(a.title)) + 1 || 99) -
                        (DOT_ORDER.indexOf(colorLabel(b.title)) + 1 || 99),
                    )
                    .map((v) => {
                    const label = colorLabel(v.title);
                    const active = v.id === variant?.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={label}
                        title={label}
                        onClick={() => selectVariant(v.id)}
                        className={cn(
                          "size-9 rounded-full border border-plum/20 ring-offset-2 ring-offset-background transition-all",
                          SWATCH_CLASS[label] ?? "bg-plum/20",
                          active ? "ring-2 ring-plum" : "hover:ring-1 hover:ring-plum/40",
                          !v.availableForSale && "opacity-45",
                        )}
                      />
                    );
                  })}
                </div>
              </div>
            ) : (
              colorOption && colorOption.values.length > 0 && (
                <div className="mt-8">
                  <p className="label-caps text-[10px] text-plum/50">
                    {colorLabel(colorOption.name)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => selectVariant(v.id)}
                        className={cn(
                          "label-caps rounded-full px-4 py-2 text-[10px] transition-colors",
                          v.id === variant?.id
                            ? "bg-plum text-cream"
                            : "bg-plum/5 text-plum hover:bg-plum/10",
                          !v.availableForSale && "opacity-45",
                        )}
                      >
                        {colorLabel(v.title)}
                      </button>
                    ))}
                  </div>
                </div>
              )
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
