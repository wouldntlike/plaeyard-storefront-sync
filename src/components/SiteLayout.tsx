import { useEffect, useState, type ReactNode } from "react";
import { useCartSync } from "@/hooks/useCartSync";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CartDrawer } from "./CartDrawer";
import { WelcomePopup } from "./WelcomePopup";
import { ComingSoon } from "./ComingSoon";

const PREVIEW_KEY = "plaeyard-store-preview";

export function SiteLayout({ children }: { children: ReactNode }) {
  useCartSync();
  const [storePreview, setStorePreview] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "store") {
      sessionStorage.setItem(PREVIEW_KEY, "1");
      setStorePreview(true);
      return;
    }

    setStorePreview(sessionStorage.getItem(PREVIEW_KEY) === "1");
  }, []);

  if (!storePreview) return <ComingSoon />;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <WelcomePopup />
    </div>
  );
}
