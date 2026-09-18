import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ValuesSection } from "@/components/ValuesSection";
import { PillButton } from "@/components/PillButton";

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

function About() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <h1 className="text-display text-4xl text-plum sm:text-5xl">about plaeyard</h1>
        <div className="mt-8 space-y-6 text-base leading-relaxed text-plum/80 sm:text-lg">
          <p className="text-display text-xl font-bold text-plum sm:text-2xl">
            plaeyard started with something i was searching for myself: a place to belong while i
            was still becoming.
          </p>
          <p>
            i didn't create this because i had everything figured out. i created it through the
            process of figuring it out.
          </p>
          <p>
            learning movement. learning how to teach. learning my body. learning how to build
            something from an idea i couldn't stop thinking about. there were mistakes, pivots,
            uncomfortable seasons, and a lot of moments where all i could do was trust that god was
            using what i was learning for something bigger than me.
          </p>
          <p>and somewhere along the way, i realized that was the point.</p>
          <p className="text-display text-xl font-bold text-plum sm:text-2xl">
            we're all learning how to plae.
          </p>
          <p>
            your version of movement may look completely different from mine. maybe it's pilates.
            maybe it's lifting, running, stretching, dancing, walking, or simply choosing to show
            up for your body today.
          </p>
          <p>
            there is no perfect way to move. no perfect timeline. no finish line you have to reach
            before you belong here.
          </p>
          <p className="text-display text-xl font-bold text-plum sm:text-2xl">come as you are.</p>
          <p>
            plaeyard is a community built around discovering what <em>plae</em> means to you —
            giving yourself permission to try, fall, grow, change, and keep going. and as we grow
            through our own journeys, we get to share the fruit of what we've learned with the
            people around us.
          </p>
          <p>
            that's why our mat is called <strong className="text-plum">the foundation mat</strong>.
          </p>
          <p>
            because every month, every season, and every version of you may bring a different kind
            of movement — but you can always come back to your foundation.
          </p>
          <p>a place to begin again.</p>
          <p>a place to grow.</p>
          <p>a place to plae.</p>
          <p className="text-display text-xl font-bold text-plum sm:text-2xl">
            i created plaeyard to share what movement has given me, but i don't want this story to
            end with mine.
          </p>
          <p>
            i want to see how <em>you</em> plae.
            <br />
            i want to know what <em>plae</em> means to you.
            <br />
            i want us to learn from one another, grow alongside one another, and remember that even
            through the process, we're allowed to have faith, find joy, and keep playing.
          </p>
          <p className="text-display text-xl font-bold text-plum sm:text-2xl">
            the world is your plaeyard.
            <br />
            come as you are.
            <br />
            your foundation to plae.
          </p>
          <p className="text-plum/70">— alyssa, founder of plaeyard</p>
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
