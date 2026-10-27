import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { NewsletterBand } from "@/components/NewsletterBand";
import type { ReactNode } from "react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "community · plaeyard" },
      {
        name: "description",
        content:
          "upcoming plaeyard community events — moves, meetups, and moments to plae together. coming soon.",
      },
      { property: "og:title", content: "community · plaeyard" },
      {
        property: "og:description",
        content:
          "upcoming plaeyard community events — moves, meetups, and moments to plae together. coming soon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Community,
});

function Card({ children }: { children: ReactNode }) {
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

function Community() {
  return (
    <SiteLayout>
      <div className="bg-[#f491a6]">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="text-display text-4xl text-plum sm:text-5xl">community events</h1>
          <p className="mt-4 text-base text-plum/70 sm:text-lg">
            come plae with us.
          </p>

          <div className="mt-10">
            <Card>
              <div className="space-y-10 text-base leading-relaxed text-plum/80 sm:text-lg">
                <div>
                  <Lead>events are on the way.</Lead>
                  <p className="mt-6">
                    we're planning community events where you can move, meet people, and plae
                    together — pop-ups, group sessions, and moments built around your playground of
                    movement.
                  </p>
                  <p className="mt-6">nothing is on the calendar yet, but it's coming.</p>
                </div>

                <div>
                  <Lead>be the first to know.</Lead>
                  <p className="mt-6">
                    join the email list below and you'll hear about every event the moment it's
                    announced. that's where dates, locations, and sign-ups will land first.
                  </p>
                </div>

                <div>
                  <Lead>in the meantime.</Lead>
                  <p className="mt-6">
                    follow along on{" "}
                    <a
                      href="https://www.instagram.com/plaeyard/"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-plum underline decoration-blush decoration-2 underline-offset-2"
                    >
                      instagram
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://www.tiktok.com/@plaeyard"
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-plum underline decoration-blush decoration-2 underline-offset-2"
                    >
                      tiktok
                    </a>{" "}
                    for what we're up to, or{" "}
                    <Link
                      to="/shop"
                      className="font-medium text-plum underline decoration-blush decoration-2 underline-offset-2"
                    >
                      shop the store
                    </Link>{" "}
                    while you wait.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <NewsletterBand />
    </SiteLayout>
  );
}
