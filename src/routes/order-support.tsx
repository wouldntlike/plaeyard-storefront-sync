import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import type { ReactNode } from "react";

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
        content:
          "quick help with your plaeyard order: tracking, changes, damaged items, and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OrderSupport,
});

function Section({ children }: { children: ReactNode }) {
  return (
    <section className="rounded-[18px] bg-card p-6 text-plum/80 shadow-card sm:p-10">
      {children}
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="text-display text-xl font-bold text-plum sm:text-2xl">{children}</p>
  );
}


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
        catch a mistake immediately, email us with your order number and we'll do our best to
        catch it before it ships.
      </>
    ),
  },
  {
    q: "my order arrived damaged or wrong.",
    a: (
      <>
        That's on us. Email us within 14 days of delivery with your order number and a photo of
        the item, and we'll replace it or refund you, whichever works best for you.
      </>
    ),
  },
  {
    q: "tracking says delivered, but i can't find it.",
    a: (
      <>
        Check with neighbors and around your doorstep first. Still nothing? Reach out and we'll
        help you file a claim with the carrier.
      </>
    ),
  },
  {
    q: "can i return my order?",
    a: (
      <>
        All sales are final. We don't accept returns or offer refunds for changed minds. But if
        something arrives damaged or defective, we'll always make it right. See the full policy
        on our{" "}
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
      <div className="bg-plum">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="text-display text-4xl text-cream sm:text-5xl">order support</h1>
          <p className="mt-4 text-base text-blush sm:text-lg">
            quick answers about your order, or a real person if you need one.
          </p>



          <div className="mt-10 space-y-6 text-base leading-relaxed text-plum/80 sm:text-lg">
            {faqs.map(({ q, a }) => (
              <Section key={q}>
                <Lead>{q}</Lead>
                <p className="mt-6">{a}</p>
              </Section>
            ))}

            <section className="rounded-[18px] border-2 border-blush bg-plum p-6 text-blush shadow-card sm:p-10">
              <p className="text-display text-xl font-bold text-blush sm:text-2xl">still need a hand?</p>

              <p className="mt-6">
                We're here.&nbsp;
                <br />
                Email us any time at{" "}
                <a
                  href="mailto:support@plaeyard.com"
                  className="font-medium text-blush underline decoration-blush decoration-2 underline-offset-2"
                >
                  support@plaeyard.com
                </a>
                {" "}and we'll get back to you within 1 to 2 business days.
                <br />
              </p>
            </section>
          </div>

          <div className="mt-10 rounded-[18px] bg-blush-soft p-6 text-center shadow-card sm:p-10">
            <p className="text-display text-xl font-bold text-plum sm:text-2xl">contact us</p>
            <p className="mt-3 text-sm text-plum/70 sm:text-base">
              include your order number so we can help you faster.
            </p>
            <a
              href="mailto:support@plaeyard.com"
              className="mt-5 inline-block rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-plum-deep sm:text-base"
            >

              support@plaeyard.com
            </a>
          </div>

        </div>
      </div>
    </SiteLayout>
  );
}
