import { useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Minus, Plus, Trash2, Loader2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/shopify";
import { PillButton } from "./PillButton";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setOpen,
    isLoading,
    isSyncing,
    updateQuantity,
    removeItem,
    getCheckoutUrl,
    syncCart,
  } = useCartStore();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + Number.parseFloat(item.price.amount) * item.quantity,
    0,
  );
  const currency = items[0]?.price.currencyCode ?? "USD";

  useEffect(() => {
    if (isOpen) syncCart();
  }, [isOpen, syncCart]);

  const handleCheckout = () => {
    const checkoutUrl = getCheckoutUrl();
    if (checkoutUrl) {
      const win = window.open(checkoutUrl, "_blank");
      if (!win) {
        // Popup was blocked — navigate this tab instead
        window.location.assign(checkoutUrl);
      }
      setOpen(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex h-full w-full flex-col border-plum/10 bg-cream sm:max-w-md">
        <SheetHeader className="shrink-0 border-b border-plum/10 pb-4">
          <SheetTitle className="text-display text-2xl lowercase text-plum">your bag</SheetTitle>
          <p className="text-sm text-plum/60">
            {totalItems === 0
              ? "nothing here yet, pay to plae"
              : `${totalItems} item${totalItems !== 1 ? "s" : ""}`}
          </p>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center text-plum/50">
              <ShoppingBag className="mx-auto mb-4 size-10" />
              <p className="text-sm">your bag is empty</p>
            </div>
          </div>
        ) : (
          <>
            <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.variantId} className="flex gap-4">
                    <div className="size-20 shrink-0 overflow-hidden rounded-[14px] bg-plum/5">
                      {item.product.node.images?.edges?.[0]?.node && (
                        <img
                          src={item.product.node.images.edges[0].node.url}
                          alt={item.product.node.title}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-display truncate text-base lowercase text-plum">
                        {item.product.node.title}
                      </h4>
                      {item.selectedOptions.length > 0 && (
                        <p className="text-xs text-plum/55">
                          {item.selectedOptions.map((o) => o.value).join(" • ")}
                        </p>
                      )}
                      <p className="mt-1 text-sm font-bold text-plum">
                        {formatPrice(item.price.amount, item.price.currencyCode)}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <button
                        onClick={() => removeItem(item.variantId)}
                        aria-label="Remove item"
                        className="text-plum/40 transition-colors hover:text-plum"
                      >
                        <Trash2 className="size-4" />
                      </button>
                      <div className="flex items-center gap-1 rounded-full bg-plum/5 p-1">
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex size-6 items-center justify-center rounded-full text-plum hover:bg-plum/10"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-plum">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex size-6 items-center justify-center rounded-full text-plum hover:bg-plum/10"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 space-y-4 border-t border-plum/10 pt-4">
              <div className="flex items-center justify-between">
                <span className="label-caps text-[11px] text-plum/60">subtotal</span>
                <span className="text-display text-xl text-plum">
                  {formatPrice(String(totalPrice), currency)}
                </span>
              </div>
              <p className="text-xs text-plum/50">taxes and shipping calculated at checkout</p>
              <PillButton
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleCheckout}
                disabled={items.length === 0 || isLoading || isSyncing}
              >
                {isLoading || isSyncing ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  "checkout"
                )}
              </PillButton>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
