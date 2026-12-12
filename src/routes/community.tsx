import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { NewsletterBand } from "@/components/NewsletterBand";
import { Bubble } from "@/components/Bubble";
import { PillButton } from "@/components/PillButton";
import type { MouseEvent } from "react";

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

const INSTAGRAM_URL = "https://www.instagram.com/plaeyard/";

function openInstagram(e: MouseEvent<HTMLAnchorElement>) {
  // Inside the Lovable preview iframe a plain target=_blank can be blocked,
  // so fall back to navigating the top window.
  e.preventDefault();
  const w = window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  if (!w) {
    try {
      (window.top ?? window).location.href = INSTAGRAM_URL;
    } catch {
      window.location.href = INSTAGRAM_URL;
    }
  }
}

function Community() {
  return (
    <SiteLayout>
      <div className="bg-plum">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
          <h1 className="text-display text-4xl text-blush sm:text-5xl">community events</h1>
          <div className="mt-10 space-y-8 animate-in fade-in duration-300">
            <Bubble title="events are on the way" support="come plae with us.">
              <p>
                We're planning community events where you can move, meet people, and plae together.
                Pop-ups, group sessions, and moments built around your playground of movement.
              </p>
            </Bubble>
            <Bubble title="be the first to know">
              <p>
                Join the email list below and you'll hear about every event the moment it's
                announced. That's where dates, locations, and sign-ups will be announced first.
              </p>
              <div className="pt-2">
                <PillButton asChild>
                  <a href="#newsletter">join the list</a>
                </PillButton>
              </div>
            </Bubble>
            <Bubble title="in the meantime..." outline>
              <p>
                Until we meet in person, come hang out with us on social media. Follow along for
                behind the scenes moments, little updates and everything we're building together.
              </p>
              <div className="pt-2">
                <PillButton asChild variant="blush">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={openInstagram}
                  >
                    <Instagram className="size-4" aria-hidden="true" />
                    instagram
                  </a>
                </PillButton>
              </div>
            </Bubble>
          </div>
        </div>
      </div>
      <NewsletterBand />
    </SiteLayout>
  );
}
