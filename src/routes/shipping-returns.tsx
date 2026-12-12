import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Bubble } from "@/components/Bubble";
import { PillButton } from "@/components/PillButton";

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

const emailLink =
  "font-medium text-plum underline decoration-blush decoration-2 underline-offset-2";

function ShippingReturns() {
  return (
    <SiteLayout>
      <div className="bg-background">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
          <h1 className="text-display text-4xl text-plum sm:text-5xl">shipping &amp; returns</h1>
          <p className="mt-4 text-[13px] font-semibold italic leading-snug text-plum sm:text-[15px]">
            everything you need to know before you plae.
          </p>

          <div className="mt-10 space-y-8 animate-in fade-in duration-300">
            <Bubble title="all sales are final.">
              <p>
                Every order is final once it's placed. We don't accept returns or offer refunds for
                changed minds. So please double check your color, size, and shipping address before
                you check out.
              </p>
              <p>
                That said, we stand behind everything we make.&nbsp;
                <br />
                If something arrives damaged or defective, that's on us.&nbsp;
                <br />
                See "damaged or defective items" below and we'll make it right.
              </p>
            </Bubble>

            <Bubble title="shipping">
              <ul className="list-disc space-y-3 pl-5 marker:text-blush">
                <li>Free us shipping on orders over $90.</li>
                <li>
                  Standard us shipping is a flat rate and typically arrives within 5 to 10 business
                  days after your order ships.
                </li>
                <li>
                  Orders are processed and shipped within 2 to 5 business days.&nbsp;
                  <br />
                  You'll get a tracking link by email as soon as yours is on the way.
                </li>
                <li>
                  We currently ship within the united states. International shipping isn't available
                  yet. Join the vip list and you'll be the first to know when it is.
                </li>
              </ul>
            </Bubble>

            <Bubble title="damaged or defective items">
              <p>
                If your order arrives damaged, defective, or isn't what you ordered, email us at{" "}
                <a href="mailto:support@plaeyard.com" className={emailLink}>
                  support@plaeyard.com
                </a>{" "}
                within 14 days of delivery with your order number and a photo of the item. We'll
                replace it or refund you, whichever works best for you.
              </p>
            </Bubble>

            <Bubble title="lost or stolen packages">
              <p>
                Once your order is marked delivered by the carrier, plaeyard isn't responsible for
                lost or stolen packages. If your tracking says delivered but you can't find it,
                check with neighbors and around your doorstep first. Then reach out and we'll help
                you file a claim with the carrier.
              </p>
            </Bubble>

            <Bubble title="order changes & cancellations">
              <p>
                Orders begin processing right away, so we can't guarantee changes or cancellations
                after checkout. If you catch a mistake immediately, email us and we'll do our best
                to catch it before it ships.
              </p>
            </Bubble>

            <Bubble dark>
              <p className="text-display text-xl font-bold text-cream sm:text-2xl">questions?</p>
              <p className="mt-4 text-[16px] leading-relaxed text-cream/80 sm:text-[18px]">
                We're here. Reach us any time at{" "}
                <a
                  href="mailto:support@plaeyard.com"
                  className="font-medium text-cream underline decoration-blush decoration-2 underline-offset-2"
                >
                  support@plaeyard.com
                </a>
                .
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
