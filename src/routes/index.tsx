import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import heroAsset from "@/assets/plaeyard-hero-mat.jpeg.asset.json";
import { SiteLayout } from "@/components/SiteLayout";
import { CollectionRow } from "@/components/CollectionRow";
import { CategoryTiles } from "@/components/CategoryTiles";
import { ValuesSection } from "@/components/ValuesSection";
import { NewsletterBand } from "@/components/NewsletterBand";
import { PillButton } from "@/components/PillButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "plaeyard — mats & bottles for wherever you land" },
      {
        name: "description",
        content:
          "plaeyard makes simple, durable yoga mats and water bottles. come as you are — free US shipping over $75.",
      },
      { property: "og:title", content: "plaeyard — come as you are" },
      {
        property: "og:description",
        content: "simple, durable mats and bottles for wherever you land.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [isRolling, setIsRolling] = useState(false);

  const handleShopClick = () => {
    if (isRolling) return;
    setIsRolling(true);
    setTimeout(() => {
      navigate({ to: "/shop" });
    }, 700);
  };

  return (
    <SiteLayout>
      <section className="relative isolate min-h-[78vh] overflow-hidden sm:min-h-[86vh]">
        <img
          src={heroAsset.url}
          alt="Woman carrying a plum plaeyard yoga mat with a pink strap outdoors"
          width={1356}
          height={1920}
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-14 sm:min-h-[86vh] sm:px-6 sm:pb-20">
          <h1 className="text-display max-w-2xl text-5xl text-cream sm:text-7xl lg:text-8xl">
            come as you are.
          </h1>
          <p className="mt-4 max-w-md text-sm text-cream/80 sm:text-base">
            mats and bottles made simple, built to go wherever your practice does.
          </p>
          <div className="mt-8">
            <PillButton
              variant="cream"
              size="lg"
              onClick={handleShopClick}
              className={isRolling ? "animate-roll-up pointer-events-none" : ""}
              aria-label="shop the collection"
            >
              <span>shop the collection</span>
            </PillButton>
          </div>
        </div>
      </section>

      <CollectionRow />
      <CategoryTiles />
      <ValuesSection />
      <NewsletterBand />
    </SiteLayout>
  );
}
