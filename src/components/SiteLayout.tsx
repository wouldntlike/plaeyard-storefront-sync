import { useEffect, type ReactNode } from "react";
import { useCartSync } from "@/hooks/useCartSync";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CartDrawer } from "./CartDrawer";
import { WelcomePopup } from "./WelcomePopup";
import { AnnouncementBar } from "./AnnouncementBar";

// product photos: block right-click "save image as" and drag-to-desktop.
// a screenshot can never be stopped on the web, so this only removes the easy ways.
function useProtectImages() {
  useEffect(() => {
    const block = (event: Event) => {
      if (event.target instanceof HTMLImageElement) event.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);
}

export function SiteLayout({
  children,
  overlayHeader = false,
}: {
  children: ReactNode;
  /** homepage: header floats over the hero (rhode-style) */
  overlayHeader?: boolean;
}) {
  useCartSync();
  useProtectImages();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {overlayHeader && <AnnouncementBar />}
      <SiteHeader overlay={overlayHeader} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <WelcomePopup />
    </div>
  );
}
