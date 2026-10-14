import { type ReactNode } from "react";
import { useCartSync } from "@/hooks/useCartSync";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CartDrawer } from "./CartDrawer";
import { WelcomePopup } from "./WelcomePopup";

export function SiteLayout({ children }: { children: ReactNode }) {
  useCartSync();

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
