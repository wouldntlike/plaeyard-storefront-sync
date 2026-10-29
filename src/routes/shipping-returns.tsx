import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import type { ReactNode } from "react";

export const Route = createFileRoute("/shipping-returns")({
  head: () => ({
    meta: [
      { title: "shipping & returns · plaeyard" },
      {
        name: "description",
        content:
          "shipping details and return policy for plaeyard. free us shipping over $90. all sales are final, but if something arrives damaged, we'll make it right.",
      },
      { property: "og:title", content: "shipping & returns · plaeyard" },
      {
        property: "og:description",
        content:
          "free us shipping over $90. all sales are final, but if something arrives damaged, we'll make it right.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingReturns,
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

function ShippingReturns() {
  return (
    <SiteLayout>
      <div className="bg-plum">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="text-display text-4xl text-cream sm:text-5xl">shipping &amp; returns</h1>
          <p className="mt-4 text-base text-blush sm:text-lg">
            everything you need to know before you plae.
          </p>


          <div className="mt-10 space-y-6 text-base leading-relaxed text-plum/80 sm:text-lg">
            <Section>
              <Lead>all sales are final.</Lead>
              <p className="mt-6">
                Every order is final once it's placed. We don't accept returns or offer refunds for
                changed minds. So please double check your color, size, and shipping address before
                you check out.
              </p>
              <p className="mt-6">
                That said, we stand behind everything we make.&nbsp;
                <br />
                If something arrives damaged or defective, that's on us.&nbsp;
                <br />
                See "damaged or defective items" below and we'll make it right.
                <br />
              </p>
            </Section>

            <Section>
              <Lead>shipping</Lead>
              <ul className="mt-6 list-disc space-y-3 pl-5">
                <li>Free us shipping on orders over $90.</li>
                <li>
                  Standard us shipping is a flat rate and typically arrives within 5 to 10 business
                  days after your order ships.
                </li>
                <li>
                  Orders are processed and shipped within 2 to 5 business days.&nbsp;
                  <br />You'll get a tracking link by email as soon as yours is on the way.
                </li>
                <li>
                  We currently ship within the united states. International shipping isn't
                  available yet. Join the vip list and you'll be the first to know when it is.
                </li>
              </ul>
            </Section>

            <Section>
              <Lead>damaged or defective items</Lead>
              <p className="mt-6">
                 If your order arrives damaged, defective, or isn't what you ordered, email us at{" "}
                <a
                  href="mailto:support@plaeyard.com"
                  className="font-medium text-plum underline decoration-blush decoration-2 underline-offset-2"
                >
                  support@plaeyard.com
                </a>{" "}
                within 14 days of delivery with your order number and a photo of the item. We'll
                replace it or refund you, whichever works best for you.
              </p>
            </Section>

            <Section>
              <Lead>lost or stolen packages</Lead>
              <p className="mt-6">
                 Once your order is marked delivered by the carrier, plaeyard isn't responsible for
                 lost or stolen packages. If your tracking says delivered but you can't find it,
                 check with neighbors and around your doorstep first. Then reach out and we'll help
                you file a claim with the carrier.
              </p>
            </Section>

            <Section>
              <Lead>order changes &amp; cancellations</Lead>
              <p className="mt-6">
                 Orders begin processing right away, so we can't guarantee changes or cancellations
                 after checkout. If you catch a mistake immediately, email us and we'll do our best
                to catch it before it ships.
              </p>
            </Section>

            <section className="rounded-[18px] border-2 border-blush bg-plum p-6 text-blush shadow-card sm:p-10">
              <p className="text-display text-xl font-bold text-blush sm:text-2xl">questions?</p>
              <p className="mt-6">
                 We're here. Reach us any time at{" "}
                <a
                  href="mailto:support@plaeyard.com"
                  className="font-medium text-blush underline decoration-blush decoration-2 underline-offset-2"
                >
                  support@plaeyard.com
                </a>
                .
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
