import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ValuesSection } from "@/components/ValuesSection";
import { PillButton } from "@/components/PillButton";
import type { ReactNode } from "react";
import { MatUnroll } from "@/components/MatUnroll";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "about plaeyard — we're all learning how to plae" },
      {
        name: "description",
        content:
          "plaeyard started with something i was searching for myself: a place to belong while i was still becoming. we're all learning how to plae.",
      },
      { property: "og:title", content: "about plaeyard" },
      {
        property: "og:description",
        content: "a place to belong while i was still becoming — the plaeyard story.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function Section({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <MatUnroll>
    <section
      className={
        dark
          ? "rounded-[18px] bg-plum p-6 shadow-card sm:p-10"
          : "rounded-[18px] bg-card p-6 text-plum/80 shadow-card sm:p-10"
      }
    >
      {children}
    </section>
    </MatUnroll>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="text-display text-xl font-bold text-plum sm:text-2xl">{children}</p>
  );
}

function About() {
  return (
    <SiteLayout>
      <div className="bg-[#f491a6]">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="text-display text-4xl text-plum sm:text-5xl">about plaeyard</h1>
        <div className="mt-10 space-y-6 text-base leading-relaxed text-plum/80 sm:text-lg">
          <Section>
            <Lead>plaeyard started with something i was searching for myself: a place to belong while i was still becoming.</Lead>
            <p className="mt-6">
              i didn't create this because i had everything figured out. i created it through the
              process of figuring it out.
            </p>
            <p className="mt-6">
              learning movement. learning how to teach. learning my body. learning how to build
              something from an idea i couldn't stop thinking about. there were mistakes, pivots,
              uncomfortable seasons, and a lot of moments where all i could do was trust that god was
              using what i was learning for something bigger than me.
            </p>
            <p className="mt-6">and somewhere along the way, i realized that was the point.</p>
          </Section>

          <Section>
            <Lead>we're all learning how to plae.</Lead>
            <p className="mt-6">
              your version of movement may look completely different from mine. maybe it's pilates.
              maybe it's lifting, running, stretching, dancing, walking, or simply choosing to show
              up for your body today.
            </p>
            <p className="mt-6">
              there is no perfect way to move. no perfect timeline. no finish line you have to reach
              before you belong here.
            </p>
          </Section>

          <Section>
            <Lead>come as you are.</Lead>
            <p className="mt-6">
              plaeyard is a community built around discovering what <em>plae</em> means to you —
              giving yourself permission to try, fall, grow, change, and keep going. and as we grow
              through our own journeys, we get to share the fruit of what we've learned with the
              people around us.
            </p>
            <p className="mt-6">
              that's why our mat is called <strong className="text-plum">the foundation mat</strong>.
            </p>
            <p className="mt-6">
              because every month, every season, and every version of you may bring a different kind
              of movement — but you can always come back to your foundation.
            </p>
          </Section>

          <Section>
            <p>a place to begin again.</p>
            <p className="mt-4">a place to grow.</p>
            <p className="mt-4">a place to plae.</p>
          </Section>

          <Section>
            <Lead>i created plaeyard to share what movement has given me, but i don't want this story to end with mine.</Lead>
            <p className="mt-6">
              i want to see how <em>you</em> plae.
              <br />
              i want to know what <em>plae</em> means to you.
              <br />
              i want us to learn from one another, grow alongside one another, and remember that even
              through the process, we're allowed to have faith, find joy, and keep playing.
            </p>
          </Section>

          <Section dark>
            <p className="text-display text-xl font-bold text-cream sm:text-2xl">
              the world is your plaeyard.
              <br />
              come as you are.
              <br />
              your foundation to plae.
            </p>
            <p className="mt-6 text-cream/70">— alyssa, founder of plaeyard</p>
          </Section>
        </div>
        <div className="mt-10">
          <PillButton asChild variant="primary" size="lg">
            <Link to="/shop">shop the collection</Link>
          </PillButton>
        </div>
        </div>
      </div>
      <ValuesSection />
    </SiteLayout>
  );
}
