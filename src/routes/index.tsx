import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/plaeyard-hero-mat-v2.png.asset.json";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductRail } from "@/components/home/ProductRail";
import {
  CommunityCarousel,
  EditorialBanner,
  LineupBanner,
  SplitFeature,
  ValuesSplit,
} from "@/components/home/Editorial";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "plaeyard - be the first to plae" },
      {
        name: "description",
        content: "plaeyard is coming soon. be the first to plae — join the list for early access.",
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

// Layout follows rhodeskin.com: inset rounded hero with the header floating on it,
// product rail, editorial banner, split feature, second rail, wide banner,
// community carousel, values split, panel footer.
function Index() {
  return (
    <SiteLayout overlayHeader>
      <section className="mx-3 mt-2 sm:mx-4">
        <div className="frame relative isolate h-[calc(100svh-4.5rem)] min-h-[560px]">
          <img
            src={heroAsset.url}
            alt="Woman in white athletic wear carrying a rolled plum plaeyard yoga mat with a pink strap outdoors by the water"
            width={1920}
            height={1824}
            className="absolute inset-0 -z-10 size-full object-cover object-center"
          />
          {/* soft top + bottom shade so the floating nav and copy stay readable */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-plum/35 via-transparent to-plum/45" />
          <div className="absolute bottom-0 left-0 p-6 text-cream sm:p-9">
            <h1 className="text-display text-[1.75rem] font-medium tracking-tight normal-case sm:text-[2.1rem]">
              your playground of movement.
            </h1>
            <Link to="/shop" className="pill-line mt-4 hover:bg-cream hover:text-plum">
              shop the collection
            </Link>
          </div>
        </div>
      </section>

      <ProductRail title="inside the plaeyard" filter={(p) => p.node.availableForSale} />
      <EditorialBanner />
      <SplitFeature />
      <ProductRail title="coming to plae" filter={(p) => !p.node.availableForSale} />
      <LineupBanner />
      <CommunityCarousel />
      <ValuesSplit />
    </SiteLayout>
  );
}
