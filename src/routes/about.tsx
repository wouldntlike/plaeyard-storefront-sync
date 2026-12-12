import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ValuesSection } from "@/components/ValuesSection";
import { PillButton } from "@/components/PillButton";
import founderPhoto from "@/assets/founder-alyssa.jpg";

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

// Changes every time this file reloads during editing, so the panels are
// rebuilt from scratch instead of patching text the editor already touched.
const CONTENT_VERSION = Date.now();

function Bubble({
  title,
  support,
  supportNowrap,
  children,
  dark,
  outline,
}: {
  title?: string;
  support?: ReactNode;
  supportNowrap?: boolean;
  children: ReactNode;
  dark?: boolean;
  outline?: boolean;
}) {
  if (dark) {
    return (
      <section className="rounded-[28px] border-2 border-blush bg-plum p-6 text-blush shadow-card sm:p-10">
        {children}
      </section>
    );
  }
  return (
    <section
      className={`rounded-[28px] p-6 shadow-card sm:p-10 ${
        outline ? "border-2 border-blush bg-transparent" : "bg-blush-soft"
      }`}
    >
      {title && (
        <h2
          className={`inline-block w-fit max-w-full rounded-full px-3.5 py-1.5 text-display text-[clamp(8px,4vw_-_4px,14px)] font-bold leading-snug text-nowrap sm:px-4 sm:py-1.5 sm:text-[17px] ${
            outline ? "bg-blush text-plum" : "bg-plum text-blush"
          }`}
        >
          {title}
        </h2>
      )}
      {support && (
        <p
          className={`mt-4 font-semibold italic leading-snug ${
            outline ? "text-blush" : "text-plum"
          } ${
            supportNowrap
              ? "text-nowrap text-[clamp(9px,4.4vw_-_4px,13px)] sm:text-[15px]"
              : "text-[13px] sm:text-[15px]"
          }`}
        >
          {support}
        </p>
      )}
      <div
        className={`${title || support ? "mt-5" : ""} space-y-5 text-[16px] leading-relaxed sm:text-[18px] ${
          outline ? "text-blush" : "text-plum/80"
        }`}
      >
        {children}
      </div>
    </section>
  );
}

function OurWorld() {
  return (
    <>
      <Bubble title="what plae means" support="we're all learning how to plae.">
        <p className="whitespace-pre-wrap">
          {
            "To us, plae means giving yourself room to figure things out.\u00a0Trying, adjusting, starting again and making something your own.\u00a0 In movement and in life, you discover what works for you by plaeying with it. Your way may look different from someone else's. And as you grow into the person you want to be, what works for you may change, too.\u00a0\u00a0\n\nGive yourself permission to explore, enjoy the process and\u00a0 keep learning about yourself along the way. Movement should feel like plae. Your playground to explore movement and challenge yourself in your own way.\u00a0\n \nThe world is your plaeyard. Plae with it. Find your way.\u00a0 \n"
          }
        </p>
      </Bubble>
      <Bubble
        title="your playground of movement "
        support="come as you are, see where it takes you."
        supportNowrap
      >
        <p className="whitespace-pre-wrap">
          Plaeyard is a community built around discovering what <em>plae</em> means to you.
          {
            "\n\nWe're creating a place to explore movement and find something you want to keep coming back to. Somewhere where you can feel welcomed while you're still becoming, appreciate where you are, and be proud of where you're headed. This is your playground to learn about yourself and grow through every season you're in.\u00a0\n\nThe foundation to keep becoming with people to share it with.\u00a0\nBring your own way to plae.\u00a0\n"
          }
        </p>
      </Bubble>
      <Bubble title="what we create">
        <p className="whitespace-pre-wrap">
          {
            "We create movement essentials you can make part of your everyday life. Pieces to reach for as you try something new, return to what you love or find a different way to move.\u00a0\n\nOur "
          }
          <strong className="text-plum">Foundation Mat</strong>
          {
            " brings that idea to life. A place to begin and grow, whatever your way to plae. As your movement changes with the seasons of your life, you can always come back to your foundation.\n"
          }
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
        support="You can begin exactly where you are. "
      >
        <p className="whitespace-pre-wrap">
          {
            "We believe movement is something you can enjoy while you're still learning.\nThere is no perfect way to move or perfect timeline to follow. You can begin where you are, ask questions, make mistakes and feel proud of showing up.\n\nThat's why we plae. \nTo make trying something new feel welcoming, find joy in learning and growing, and cheer each other on as we figure things out.\n"
          }
        </p>
      </Bubble>
      <Bubble title="your foundation to plae" support="a foundation to come back to.">
        <p className="whitespace-pre-wrap">
          {
            "We believe finding movement you connect with can help you build trust in yourself. You learn to challenge yourself, when to slow down and what makes you want to keep showing up. \n\nThat's the foundation we want to help you build. Through the experiences we share in the essentials we create, we're here to support a way of moving that feels like yours.\n"
          }
        </p>
      </Bubble>
    </>
  );
}

function TheCommunity() {
  return (
    <>
      <Bubble title="who plaeyard is for" support="whatever movement looks like for you today.">
        <p className="whitespace-pre-wrap">
          {
            "For the curious beginner, the person finding their way back and the one who already knows what they love. For anyone looking to show up for themselves, move their bodies, meet people and just plae. \n\nCome on your own or bring a friend. There's someone here to plae with. \n"
          }
        </p>
      </Bubble>
      <Bubble title="come as you are" support="there's room for you at the plaeyard.">
        <p className="whitespace-pre-wrap">
          {
            "Everyone brings something different. A way of moving, an experience, a perspective or a little encouragement when someone needs it. \n\nAs we grow through our own journeys, we get to share the fruit of what we've learned. We're building a community where we learn from one another, celebrate each other's progress and grow alongside each other.\n\nYou have something to bring, too. \n"
          }
        </p>
      </Bubble>
      <Bubble title="get involved" support="stay close to the plaeyard." outline>
        <p className="whitespace-pre-wrap">
          {
            "Join our email list for upcoming pop-ups, community events, and new things to plae with. \n\nWe'd love to see you at our next plae day. \n"
          }
        </p>
        <div className="pt-2">
          <PillButton asChild variant="blush">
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
      <Bubble title="hi, i'm alyssa" support="something i was searching for myself.">
        <p className="whitespace-pre-wrap">
          {
            "I'm Alyssa, the founder of plaeyard and movement instructor based in Miami.\u00a0 \u00a0Plaeyard started with something I was searching for myself. A place to belong while I was still becoming.\u00a0\u00a0\n\n\u00a0It grew as I learned to teach, explored my own relationship with movement and began bringing my ideas and designs to life. Something I couldn't stop thinking about became something I could share.\n\n"
          }
        </p>
      </Bubble>
      <Bubble title="my connection to movement" support={"Learning as I go.\u00a0"}>
        <p className="whitespace-pre-wrap">
          {
            "Movement has looked different for me in different seasons. Sometimes I wanted to feel stronger. Sometimes I've needed to slow down, reconnect with my body or let myself be a beginner again.\n\nLearning how to move and how to teach has meant trying, making mistakes and finding my own way. Through the pivots and uncomfortable seasons, my faith has helped me trust that God was using what I was learning for something bigger than me.\u00a0.\u00a0\n\n"
          }
        </p>
        <p>{"\n"}</p>
        <div className="whitespace-pre-wrap">
          {
            "Along the way, I learned how to plae with it. Trying different things, making adjustments and finding something positive in what each experience was teaching me. I began finding joy in the process, even while I was still figuring things out.\n\nThat experience continues to shape what I'm building with plaeyard.\n"
          }
        </div>
      </Bubble>
      <Bubble title="why i started plaeyard" support="i want to see how you plae.">
        <p className="whitespace-pre-wrap">
          {
            "I created plaeyard to share what movement has given me, but I don't want this story to end with mine. I want to see how you plae and hear what it means to you.\u00a0\n\nI want to know what you love, what you're curious about and what you find when you give yourself room to try. My hope is that you find something here that becomes part of your own story, whether that's a way to move, people to grow with or the encouragement to begin.\u00a0\n\nThat's the playground I want to build. Somewhere we can learn from each other and find something positive in the process. Somewhere we can have Faith, find joy, and keep plaeying, even while we're still figuring things out.\u00a0\n\n"
          }
        </p>
        <p>{"\n"}</p>
      </Bubble>
      <Bubble dark>
        <p className="text-display whitespace-pre-wrap text-xl font-bold text-blush sm:text-2xl">
          {"the world is your plaeyard.\ncome as you are.\nyour foundation to plae."}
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
          <div className="mx-auto mt-8 w-full max-w-[224px] overflow-hidden rounded-[20px] border-2 border-blush bg-cream shadow-card">
            <img
              src={founderPhoto}
              alt="Alyssa, founder of plaeyard, holding a cream plae bottle"
              width={1200}
              height={1800}
              className="block h-auto w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
          {TABS.map((tab) => {
            const P = PANELS[tab.id];
            const isActive = tab.id === active;
            return (
              <div
                key={`${tab.id}-${CONTENT_VERSION}`}
                role="tabpanel"
                id={`panel-${tab.id}`}
                aria-labelledby={`tab-${tab.id}`}
                tabIndex={0}
                hidden={!isActive}
                className={`mt-10 space-y-8 focus-visible:outline-none ${isActive ? "animate-in fade-in duration-300" : ""}`}
              >
                <P />
              </div>
            );
          })}
        </div>
      </div>
      <ValuesSection />
    </SiteLayout>
  );
}
