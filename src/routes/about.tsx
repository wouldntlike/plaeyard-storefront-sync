import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ValuesSection } from "@/components/ValuesSection";
import { PillButton } from "@/components/PillButton";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "about plaeyard — simple, durable, yours" },
      {
        name: "description",
        content:
          "plaeyard is built on three ideas: simple, durable, yours. mats and bottles for wherever you practice.",
      },
      { property: "og:title", content: "about plaeyard" },
      { property: "og:description", content: "simple, durable, yours — the plaeyard story." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="text-display text-5xl text-plum sm:text-6xl">come as you are.</h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-plum/75">
          <p>
            plaeyard started with one mat and one idea: the gear should get out of the way. no
            levels, no jargon, no twelve versions of the same thing.
          </p>
          <p>
            we make a small number of pieces and make them well — grip that holds through sweat and
            sand, materials that age instead of falling apart, colours that feel like early morning.
          </p>
          <p>
            wherever you roll it out — a beach, a bedroom floor, a hotel carpet — that's the
            plaeyard.
          </p>
        </div>
        <div className="mt-10">
          <PillButton asChild variant="primary" size="lg">
            <Link to="/shop">shop the collection</Link>
          </PillButton>
        </div>
      </div>
      <ValuesSection />
    </SiteLayout>
  );
}
