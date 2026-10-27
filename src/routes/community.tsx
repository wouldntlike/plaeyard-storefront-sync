import { createFileRoute, Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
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
    <section className="rounded-[18px] bg-plum p-6 text-blush shadow-[0_14px_34px_-18px_rgba(56,21,33,0.45)] sm:p-10">
      {children}
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="text-display text-xl font-bold text-blush sm:text-2xl">{children}</p>
  );
}

function Community() {
  return (
    <SiteLayout>
      <div className="bg-cream">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="text-display text-4xl text-plum sm:text-5xl">community events</h1>
          <p className="mt-4 text-base text-plum/70 sm:text-lg">
            come plae with us.
          </p>

          <div className="mt-10">
            <Card>
              <div className="space-y-6 text-base leading-relaxed text-blush/90 sm:space-y-8 sm:text-lg">
                <div>
                  <Lead>events are on the way.</Lead>
                  <p className="mt-2">
                    We're planning community events where you can move, meet people, and plae together. Pop-ups, group sessions, and moments built around your playground of movement.
                  </p>
                </div>

                <div>
                  <Lead>{"be the first to know.\n"}</Lead>
                  <p className="mt-2">
                    Join the email list below and you'll hear about every event the moment it's announced. That's where dates, locations, and sign-ups will be announced first.
                  </p>
                </div>

                <div>
                  <Lead>in the meantime...</Lead>
                  <p className="mt-2">
                    Until we meet in person, come hang out with us on social media. Follow along for behind the scenes moments, little updates and everything we're building together.{"\u00a0"}
                  </p>
                </div>
              </div>
            </Card>

            <div className="mt-10 flex justify-center">
              <a
                href="https://www.instagram.com/plaeyard/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  const url = "https://www.instagram.com/plaeyard/";
                  const w = window.open(url, "_blank", "noopener,noreferrer");
                  if (!w) {
                    try {
                      (window.top ?? window).location.href = url;
                    } catch {
                      window.location.href = url;
                    }
                  }
                }}
                className="label-caps inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-[11px] text-cream transition-colors hover:bg-plum/90"
              >
                <Instagram className="size-4" aria-hidden="true" />
                instagram
              </a>
            </div>
          </div>
        </div>
      </div>
      <NewsletterBand />
    </SiteLayout>
  );
}
