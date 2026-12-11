import { createFileRoute, Link } from "@tanstack/react-router";
import heroPhoto from "@/assets/hero-plum-mat.jpg";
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
        <div className="frame relative isolate h-[78svh] min-h-[520px] sm:aspect-[17/10] sm:h-auto sm:min-h-0">
          <img
            src={heroPhoto}
            alt="Woman in pink and white athletic wear resting on a rolled plum plaeyard yoga mat"
            width={1320}
            height={815}
            className="absolute inset-0 -z-10 size-full object-cover object-[55%_40%]"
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
