import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import type { ReactNode } from "react";
import { Bubble } from "@/components/Bubble";
import { PillButton } from "@/components/PillButton";

export const Route = createFileRoute("/order-support")({
  head: () => ({
    meta: [
      { title: "order support · plaeyard" },
      {
        name: "description",
        content:
          "quick help with your plaeyard order: tracking, changes, damaged items, and more. reach us at support@plaeyard.com.",
      },
      { property: "og:title", content: "order support · plaeyard" },
      {
        property: "og:description",
        content: "quick help with your plaeyard order: tracking, changes, damaged items, and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrderSupport,
});

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "where's my order?",
    a: (
      <>
        As soon as your order ships, you'll get a tracking link by email. Orders are processed
        within 2 to 5 business days and typically arrive 5 to 10 business days after that. If your
        tracking hasn't updated in a while, reach out and we'll check on it.
      </>
    ),
  },
  {
    q: "can i change or cancel my order?",
    a: (
      <>
        Orders start processing right away, so we can't guarantee changes after checkout. If you
        catch a mistake immediately, email us with your order number and we'll do our best to catch
        it before it ships.
      </>
    ),
  },
  {
    q: "my order arrived damaged or wrong.",
    a: (
      <>
        That's on us. Email us within 14 days of delivery with your order number and a photo of the
        item, and we'll replace it or refund you, whichever works best for you.
      </>
    ),
  },
  {
    q: "tracking says delivered, but i can't find it.",
    a: (
      <>
        Check with neighbors and around your doorstep first. Still nothing? Reach out and we'll help
        you file a claim with the carrier.
      </>
    ),
  },
  {
    q: "can i return my order?",
    a: (
      <>
        All sales are final. We don't accept returns or offer refunds for changed minds. But if
        something arrives damaged or defective, we'll always make it right. See the full policy on
        our{" "}
        <Link
          to="/shipping-returns"
          className="font-medium text-plum underline decoration-blush decoration-2 underline-offset-2"
        >
          shipping &amp; returns
        </Link>{" "}
        page.
      </>
    ),
  },
];

function OrderSupport() {
  return (
    <SiteLayout>
      <div className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
          <h1 className="text-display text-4xl text-plum sm:text-5xl">order support</h1>
          <p className="mt-4 text-[13px] font-semibold italic leading-snug text-plum sm:text-[15px]">
            quick answers about your order, or a real person if you need one.
          </p>

          <div className="mt-10 space-y-8 animate-in fade-in duration-300">
            {faqs.map(({ q, a }) => (
              <Bubble key={q} title={q}>
                <p>{a}</p>
              </Bubble>
            ))}

            <Bubble dark>
              <p className="text-display text-xl font-bold text-cream sm:text-2xl">
                still need a hand?
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-cream/80 sm:text-[18px]">
                We're here.&nbsp;
                <br />
                Email us any time at{" "}
                <a
                  href="mailto:support@plaeyard.com"
                  className="font-medium text-cream underline decoration-blush decoration-2 underline-offset-2"
                >
                  support@plaeyard.com
                </a>{" "}
                and we'll get back to you within 1 to 2 business days.
              </p>
            </Bubble>

            <Bubble
              title="contact us"
              support="include your order number so we can help you faster."
              outline
            >
              <div className="pt-2">
                <PillButton asChild variant="blush" className="normal-case tracking-normal">
                  <a href="mailto:support@plaeyard.com">support@plaeyard.com</a>
                </PillButton>
              </div>
            </Bubble>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
