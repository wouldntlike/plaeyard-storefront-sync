import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/plaeyard-hero-mat-v2.png.asset.json";
import { SiteLayout } from "@/components/SiteLayout";
import { CollectionRow } from "@/components/CollectionRow";
import { CategoryTiles } from "@/components/CategoryTiles";
import { ValuesSection } from "@/components/ValuesSection";
import { NewsletterBand } from "@/components/NewsletterBand";
import { PillButton } from "@/components/PillButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "plaeyard - be the first to plae" },
      {
        name: "description",
        content:
          "plaeyard is coming soon. be the first to plae — join the list for early access.",
      },
      { property: "og:title", content: "plaeyard - be the first to plae" },
      {
        property: "og:description",
        content: "plaeyard is coming soon. be the first to plae — join the list for early access.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <div className="bg-blush-soft">
      <section className="relative isolate min-h-[78vh] overflow-hidden sm:min-h-[86vh]">

        <img
          src={heroAsset.url}
          alt="Woman in white athletic wear carrying a rolled plum plaeyard yoga mat with a pink strap outdoors by the water"
          width={1920}
          height={1824}
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col items-start justify-end px-4 pb-14 sm:min-h-[86vh] sm:px-6 sm:pb-20">
          <div>
            <h1 className="text-display whitespace-nowrap text-[clamp(1.15rem,4.05vw,3.2rem)] text-cream">
              your playground of movement.
            </h1>
            <p className="mt-1 max-w-2xl text-[1rem] font-medium text-cream/90 sm:text-[1.1rem]">
              come as you are.{"\u00a0"}
            </p>
          </div>
          <div className="mt-6">
            <PillButton asChild variant="blushOutline" size="lg">
              <Link to="/shop">shop the collection</Link>
            </PillButton>
          </div>
        </div>
      </section>

        <CollectionRow />
        <CategoryTiles />
        <ValuesSection />
        <NewsletterBand />
      </div>
    </SiteLayout>

  );
}
