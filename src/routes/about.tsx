import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronRight, ImageIcon } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ValuesSection } from "@/components/ValuesSection";
import { PillButton } from "@/components/PillButton";
import founderPhoto from "@/assets/tezza-2240.jpg.asset.json";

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

const TABS = [
  { id: "our-world", label: "who we are" },
  { id: "why-we-plae", label: "why we plae" },
  { id: "the-community", label: "the community" },
  { id: "meet-the-founder", label: "meet the founder" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function Bubble({
  title,
  support,
  supportNowrap,
  children,
  dark,
}: {
  title?: string;
  support?: ReactNode;
  supportNowrap?: boolean;
  children: ReactNode;
  dark?: boolean;
}) {
  if (dark) {
    return (
      <section className="rounded-[28px] border-2 border-blush bg-plum p-6 text-blush shadow-card sm:p-10">
        {children}
      </section>
    );
  }
  return (
    <section className="rounded-[28px] bg-blush-soft p-6 shadow-card sm:p-10">
      {title && (
        <h2
          className="inline-block w-fit max-w-full rounded-full bg-plum px-3.5 py-1.5 text-display text-[clamp(8px,4vw_-_4px,14px)] font-bold leading-snug text-nowrap text-blush sm:px-4 sm:py-1.5 sm:text-[17px]"
        >
          {title}
        </h2>
      )}
      {support && (
        <p
          className={`mt-4 font-semibold italic leading-snug text-plum ${
            supportNowrap
              ? "text-nowrap text-[clamp(9px,4.4vw_-_4px,13px)] sm:text-[15px]"
              : "text-[13px] sm:text-[15px]"
          }`}
        >
          {support}
        </p>
      )}
      <div
        className={`${title || support ? "mt-5" : ""} space-y-5 text-[16px] leading-relaxed text-plum/80 sm:text-[18px]`}
      >
        {children}
      </div>
    </section>
  );
}

function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={`photo placeholder: ${label}`}
      className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-[28px] border-2 border-dashed border-plum/30 bg-cream/50 text-plum/60"
    >
      <ImageIcon className="size-7" aria-hidden />
      <p className="label-caps text-[10px]">photo placeholder</p>
      <p className="text-xs">{label}</p>
    </div>
  );
}

function OurWorld() {
  return (
    <>
      <Bubble
        title="your playground of movement "
        support="come as you are, see where it takes you."
        supportNowrap
      >
        <p>
          Plaeyard is a community built around discovering what <em>plae</em> means to you.
          <br />
          We're creating a place to explore movement and find something you want to keep coming back to. Somewhere where you can feel welcome while you're still figuring things out, celebrate where you are, and build your foundation to keep becoming.&nbsp;
          <br />
          <br />
          <br />
          Your way of moving will change with the seasons of your life. This is your playground to learn about yourself and grow through every season you're in.&nbsp;
          <br />
          <br />
          The foundation to keep becoming with people to share it with.&nbsp;
          <br />
          Bring your own way to plae.&nbsp;
          <br />
          <br />
        </p>
      </Bubble>
      <Bubble
        title="what plae means"
        support="we're all learning how to plae."
      >
        <p>
          Plae means giving yourself room to explore.&nbsp;Your version of movement may look
          completely different from others.&nbsp;
          <br />
          <br />
          <br />
          Plae means giving yourself room to try things and make them your own. In movement and in
          life, you learn what works for you by plaeying with it. Continuing to explore, adjusting
          and trying again. As you grow into the person you want to be, what works for you may
          change, too.&nbsp;&nbsp;
          <br />
          Give yourself permission to keep discovering it.&nbsp;
          <br />
          <br />
          <br />
          The world is your plaeyard, plae with it, find your way.
        </p>
      </Bubble>
      <Bubble title="what we create" support="you can always come back to your foundation.">
        <p>
          our mat is called <strong className="text-plum">The Foundation Mat</strong>, because
          every month, every season, and every version of you may bring a different kind of
          movement, but you can always come back to your foundation.
        </p>
      </Bubble>
    </>
  );
}

function WhyWePlae() {
  return (
    <>
      <Bubble
        title="we're all learning how to plae"
        support="there is no perfect way to move."
      >
        <p>
          There is no perfect way to move. No perfect timeline. No finish line you have to reach
          before you belong here.
        </p>
      </Bubble>
      <Bubble title="your foundation to plae" support="a foundation to come back to.">
        <p>
          Movement has looked different for me in different seasons. Sometimes I've wanted to feel
          stronger. Sometimes I've needed to slow down reconnect with my body or let myself be a
          beginner again.
          <br />
          <br />
        </p>
      </Bubble>
      <PhotoPlaceholder label="movement / foundation mat image" />
    </>
  );
}

function TheCommunity() {
  return (
    <>
      <Bubble
        title="who plaeyard is for"
        support="whatever movement looks like for you today."
      >
        <p>
          for anyone choosing to show up for their body, whatever movement looks like for you
          today. No finish line you have to reach before you belong here.
        </p>
      </Bubble>
      <Bubble title="come as you are" support="there's room for you at the plaeyard.">
        <p>
          As we grow through our own journeys, we get to share the fruit of what we've learned with
          the people around us. We want us to learn from one another and grow alongside one
          another.
        </p>
      </Bubble>
      <PhotoPlaceholder label="community event image" />
      <Bubble title="get involved" support="stay close to the plaeyard.">
        <p>join the list for early drops, restocks, and community events.</p>
        <div className="pt-2">
          <PillButton asChild variant="primary">
            <a href="#newsletter">join the list</a>
          </PillButton>
        </div>
      </Bubble>
    </>
  );
}

function MeetTheFounder() {
  return (
    <>
      <div className="overflow-hidden rounded-[28px] border-2 border-blush bg-cream shadow-card">
        <img
          src={founderPhoto.url}
          alt="Alyssa, founder of plaeyard, crouching with the plaeyard foundation mat"
          className="mx-auto aspect-[4/5] w-full max-w-md object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>
      <Bubble
        title="hi, i'm alyssa"
        support="something i was searching for myself."
      >
        <p>
          Plaeyard started with something i was searching for myself, a place to belong while I
          was still becoming.
        </p>
        <p>
          I didn't create this because I had everything figured out. I created it through the
          process of figuring it out.
        </p>
      </Bubble>
      <Bubble
        title="my connection to movement"
        support="mistakes, pivots, and uncomfortable seasons."
      >
        <p>
          Learning movement. Learning how to teach. Learning my body. Learning how to build
          something from an idea I couldn't stop thinking about. There were mistakes, pivots,
          uncomfortable seasons, and a lot of moments where all I could do was trust that God was
          using what I was learning for something bigger than me.
        </p>
        <p>and somewhere along the way, I realized that was the point.</p>
      </Bubble>
      <Bubble title="why i started plaeyard" support="i want to see how you plae.">
        <p>
          I created plaeyard to share what movement has given me, but i don't want this story to
          end with mine. I want to see how <em>you</em> plae. I want to know what <em>plae</em>{" "}
          means to you.
        </p>
        <p>
          even through the process, we're allowed to have faith, find joy, and keep playing.
        </p>
      </Bubble>
      <Bubble dark>
        <p className="text-display text-xl font-bold text-blush sm:text-2xl">
          the world is your plaeyard.
          <br />
          come as you are.
          <br />
          your foundation to plae.
        </p>
        <p className="text-blush">{"— Alyssa marie, founder of plaeyard\n"}</p>
      </Bubble>
    </>
  );
}

const PANELS: Record<TabId, () => ReactNode> = {
  "our-world": OurWorld,
  "why-we-plae": WhyWePlae,
  "the-community": TheCommunity,
  "meet-the-founder": MeetTheFounder,
};

function About() {
  const [active, setActive] = useState<TabId>("our-world");
  const [headerH, setHeaderH] = useState(0);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-site-header]");
    if (!header) return;
    const ro = new ResizeObserver(() => setHeaderH(header.offsetHeight));
    ro.observe(header);
    setHeaderH(header.offsetHeight);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const check = () => setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const select = (id: TabId, focus = false) => {
    setActive(id);
    const i = TABS.findIndex((t) => t.id === id);
    const btn = tabRefs.current[i];
    if (focus) btn?.focus();
    btn?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < headerH) {
      window.scrollTo({ top: top.offsetTop - headerH, behavior: "smooth" });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex((t) => t.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next >= 0) {
      e.preventDefault();
      select(TABS[next]!.id, true);
    }
  };

  const Panel = PANELS[active];

  return (
    <SiteLayout>
      <div ref={topRef} className="bg-plum">
        <div
          className="sticky z-40 border-b border-plum/10 bg-blush-soft/95 backdrop-blur-xl"
          style={{ top: headerH }}
        >
          <div className="relative mx-auto max-w-3xl">
            <div
              ref={listRef}
              role="tablist"
              aria-label="about plaeyard sections"
              onKeyDown={onKeyDown}
              className="no-scrollbar flex gap-6 overflow-x-auto px-4 sm:justify-center sm:gap-10 sm:px-6"
            >
              {TABS.map((tab, i) => {
                const selected = tab.id === active;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(tab.id)}
                    className={`shrink-0 whitespace-nowrap border-b-[3px] py-4 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-t-md ${
                      selected
                        ? "border-plum font-extrabold text-plum"
                        : "border-transparent font-medium text-plum/60 hover:text-plum"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-y-0 right-0 w-14 items-center justify-end bg-gradient-to-l from-blush-soft to-transparent pr-2 sm:hidden ${
                canScrollRight ? "flex" : "hidden"
              }`}
            >
              <ChevronRight className="size-4 text-plum/70" />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
          <h1 className="text-display text-4xl text-blush sm:text-5xl">About Plaeyard</h1>
          <div
            key={active}
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
            tabIndex={0}
            className="mt-10 space-y-8 focus-visible:outline-none animate-in fade-in duration-300"
          >
            <Panel />
          </div>
        </div>
      </div>
      <ValuesSection />
    </SiteLayout>
  );
}
