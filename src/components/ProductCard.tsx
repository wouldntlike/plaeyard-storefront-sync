import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { colorSlug, formatPrice, splitDescription, type ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { PillButton } from "./PillButton";
import { EmailCapture } from "./EmailCapture";
import { cn } from "@/lib/utils";

// Card line: the opening hook of the tagline — cut at the first sentence end,
// or at a new sentence that lost its period ("get dressed to plae Heavyweight…").
function descriptor(description: string) {
  const { tagline } = splitDescription(description);
  const cut = tagline.search(/[.](?=\s*[A-Z])|(?<=[a-z]) (?=[A-Z])/);
  const first = (cut > 0 ? tagline.slice(0, cut) : tagline).trim();
  return first ? first.toLowerCase() : "";
}

export function ProductCard({
  product,
  className,
  hideDescription = false,
}: {
  product: ShopifyProduct;
  className?: string;
  hideDescription?: boolean;
}) {
  const node = product.node;
  const image = node.images.edges[0]?.node;
  const cardVariant = product.cardVariantId
    ? node.variants.edges.find((v) => v.node.id === product.cardVariantId)?.node
    : undefined;
  const linkSearch = cardVariant ? { color: colorSlug(cardVariant.title) } : {};
  const variant = cardVariant ?? node.variants.edges.find((v) => v.node.availableForSale)?.node
    ?? node.variants.edges[0]?.node;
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
    toast.success(`${node.title.toLowerCase()} added to your bag`, { position: "top-center" });
    setOpen(true);
  };

  return (
    <div
      className={cn(
        "group flex flex-col overflow-hidden rounded-card bg-card shadow-card transition-shadow duration-300 hover:shadow-card-hover",
        className,
      )}
    >
      <Link to="/product/$handle" params={{ handle: node.handle }} search={linkSearch} className="relative block">
        <div className="aspect-[4/5] overflow-hidden bg-plum/5">
          {image ? (
            <img
              src={image.url}
              alt={image.altText ?? node.title}
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-xs text-plum/40">
              no image
            </div>
          )}
        </div>
        {soldOut && (
          <span className="label-caps absolute top-3 left-3 rounded-full bg-blush px-3 py-1 text-[9px] text-plum">
            coming soon
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-1 p-5">
        <Link to="/product/$handle" params={{ handle: node.handle }} search={linkSearch}>
          <h3 className="text-display text-lg lowercase text-plum">{node.title}</h3>
        </Link>
        {!hideDescription && descriptor(node.description) && (
          <p className="line-clamp-1 text-sm text-plum/60">{descriptor(node.description)}</p>
        )}
        <p className="mt-1 text-sm font-bold text-plum">
          {formatPrice(
            node.priceRange.minVariantPrice.amount,
            node.priceRange.minVariantPrice.currencyCode,
          )}
        </p>

        <div className="mt-4">
          {soldOut ? (
            notify ? (
              <EmailCapture
                tags={["notify-request", `notify-${node.handle}`]}
                buttonLabel="join"
                placeholder="your email"
              />
            ) : (
              <PillButton variant="blush" className="w-full" onClick={() => setNotify(true)}>
                notify me
              </PillButton>
            )
          ) : (
            <PillButton
              variant="primary"
              className="w-full"
              onClick={handleAdd}
              disabled={adding || !variant}
            >
              {adding ? <Loader2 className="size-4 animate-spin" /> : "buy"}
            </PillButton>
          )}
        </div>
      </div>
    </div>
  );
}
