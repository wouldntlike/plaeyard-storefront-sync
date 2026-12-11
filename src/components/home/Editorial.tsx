import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import heroAsset from "@/assets/plaeyard-hero-mat-v2.png.asset.json";
import founderPhoto from "@/assets/plaeyard-founder-mirror.jpg.asset.json";
import tezzaPhoto from "@/assets/tezza-2240.jpg.asset.json";
import sketchAsset from "@/assets/plaeyard-hero-sketch.png.asset.json";
import clothingVideo from "@/assets/clothing-banner.mp4";
import clothingPoster from "@/assets/clothing-banner-poster.jpg";
import beachPhoto from "@/assets/hero-beach.jpg";
import matUnfurlPhoto from "@/assets/mat-unfurl.jpg";
import bottlesPhoto from "@/assets/bottles-on-mat.jpg";
import bottlesTrio from "@/assets/bottles-trio.jpg";
import igMatSquat from "@/assets/community/ig-mat-squat.jpg";
import igBottles from "@/assets/community/ig-bottles.jpg";
import igReformer from "@/assets/community/ig-reformer.jpg";
import igPuzzle from "@/assets/community/ig-puzzle.jpg";
import igLaptop from "@/assets/community/ig-laptop.jpg";

const INSTAGRAM = "https://www.instagram.com/plaeyard/";

/** Inset, rounded block that every rhode-style section sits in. */
function Block({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-3 mt-4 sm:mx-4 sm:mt-6 ${className}`}>{children}</section>;
}

/* ── full-width image banner, copy centred ───────────────────────────── */
export function EditorialBanner() {
  return (
    <Block>
      <div className="frame relative h-[560px] bg-[#f4f4f4] sm:aspect-[3/2] sm:h-auto">
        <img
          src={matUnfurlPhoto}
          alt="Model in white leggings and pink sneakers unrolling a plum plaeyard mat"
          loading="lazy"
          width={2400}
          height={1616}
          className="absolute inset-0 size-full object-cover object-[62%_50%] sm:object-center"
        />
        {/* copy sits in the empty white space, top-left */}
        <div className="relative max-w-sm p-7 text-plum sm:p-12 md:max-w-md md:p-16">
          <h2 className="section-title sm:text-[2.1rem]">your foundation to plae</h2>
          <p className="mt-4 text-sm leading-relaxed text-plum/75">
            Movement was never meant to look the same.
            <br />
            Plae with it. Make it yours.
          </p>
          <Link
            to="/collection/$handle"
            params={{ handle: "mats" }}
            className="pill-line mt-6 hover:bg-plum hover:text-cream"
          >
            shop mats
          </Link>
        </div>
      </div>
    </Block>
  );
}

/* ── beige copy panel left, photo right ──────────────────────────────── */
export function SplitFeature() {
  return (
    <Block>
      <div className="frame grid bg-panel shadow-[0_2px_6px_rgba(56,21,33,0.06),0_18px_40px_-10px_rgba(56,21,33,0.22)] md:aspect-[17/10] md:grid-cols-2">
        <div className="order-2 flex min-h-0 flex-col p-7 text-plum sm:p-10 md:order-1">
          {/* product shot fills the space above the copy and never overlaps it */}
          <div className="relative h-[300px] min-h-0 md:h-auto md:flex-1">
            <img
              src={bottlesTrio}
              alt="Pink, cream and raspberry plae bottles"
              loading="lazy"
              width={863}
              height={1100}
              className="absolute inset-0 size-full object-contain mix-blend-multiply"
            />
          </div>
          <h2 className="mt-6 text-display text-3xl font-bold sm:text-[2.1rem]">
            made for your next plae.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-plum/75">
            the plae bottle in pink, raspberry and cream. fill it, carry it, take it everywhere you
            go.
          </p>
          <Link
            to="/collection/$handle"
            params={{ handle: "water-bottles" }}
            className="pill-line mt-6 self-start hover:bg-plum hover:text-cream"
          >
            shop bottles
          </Link>
        </div>
        <div className="relative order-1 aspect-[4/5] md:order-2 md:aspect-auto">
          <img
            src={bottlesPhoto}
            alt="Model on a plum plaeyard mat holding a cream plae bottle, with pink and raspberry bottles beside her"
            loading="lazy"
            width={1400}
            height={2489}
            className="absolute inset-0 size-full object-cover object-[50%_42%]"
          />
        </div>
      </div>
    </Block>
  );
}

/* ── wide banner, heading + button top-left over moving image ────────── */
export function LineupBanner() {
  return (
    <Block>
      <div className="frame relative h-[460px] bg-plum sm:aspect-[1078/542] sm:h-auto">
        <video
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={clothingPoster}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={clothingVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-plum/55 via-plum/10 to-transparent" />
        <div className="relative p-6 text-cream sm:p-8">
          <h2 className="text-display text-3xl font-medium tracking-tight sm:text-[2.6rem]">
            get dressed to plae.
          </h2>
          <Link
            to="/collection/$handle"
            params={{ handle: "clothing" }}
            className="pill-line mt-4 hover:bg-cream hover:text-plum"
          >
            shop clothing
          </Link>
        </div>
      </div>
    </Block>
  );
}

/* ── "you + plaeyard": community photos with progress bar ────────────── */
// Photos from @plaeyard on Instagram; each tile opens its post.
const COMMUNITY_SHOTS = [
  {
    src: igMatSquat,
    alt: "Holding a rolled plum plaeyard mat in a studio",
    href: "https://www.instagram.com/p/DdpCYJdltte/",
  },
  {
    src: igBottles,
    alt: "Pink, cream and raspberry plae bottles on a shelf",
    href: "https://www.instagram.com/reel/DboAvMBBPEf/",
  },
  {
    src: igReformer,
    alt: "Sitting on a pilates reformer above a plaeyard mat",
    href: "https://www.instagram.com/p/DdpCYJdltte/",
  },
  {
    src: igPuzzle,
    alt: "Laying out plaeyard letters on a plum mat",
    href: "https://www.instagram.com/reel/DdaCcIcBni8/",
  },
  {
    src: igLaptop,
    alt: "plaeyard mat and laptop by the window",
    href: "https://www.instagram.com/reel/Dezl4yYBHvi/",
  },
];

export function CommunityCarousel() {
  const scroller = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const nudge = (dir: 1 | -1) =>
    scroller.current?.scrollBy({
      left: dir * scroller.current.clientWidth * 0.75,
      behavior: "smooth",
    });

  return (
    <Block>
      <div className="frame bg-panel py-7 text-plum sm:py-9">
        <div className="flex items-center justify-between gap-4 px-6 sm:px-7">
          <h2 className="section-title sm:text-[1.9rem]">you + plaeyard</h2>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-line hover:bg-plum hover:text-cream"
          >
            find us on social
          </a>
        </div>

        <div
          ref={scroller}
          className="no-scrollbar mt-6 flex snap-x gap-4 overflow-x-auto scroll-px-6 px-6 sm:gap-5 sm:scroll-px-7 sm:px-7"
        >
          {COMMUNITY_SHOTS.map((shot) => (
            <a
              key={shot.src}
              href={shot.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group aspect-square w-[70vw] shrink-0 snap-start overflow-hidden rounded-[10px] bg-tile outline-none focus-visible:ring-2 focus-visible:ring-plum/50 focus-visible:ring-offset-2 focus-visible:ring-offset-panel sm:w-[310px]"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </a>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-6 px-6 sm:px-7">
          <div className="relative h-px flex-1 bg-plum/20">
            <div
              className="absolute inset-y-0 left-0 bg-plum transition-[width] duration-200"
              style={{ width: `${Math.max(18, progress * 100)}%` }}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => nudge(-1)}
              aria-label="Previous photos"
              className="flex size-8 items-center justify-center rounded-full border border-plum/40 hover:bg-plum hover:text-cream"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              onClick={() => nudge(1)}
              aria-label="Next photos"
              className="flex size-8 items-center justify-center rounded-full border border-plum/40 hover:bg-plum hover:text-cream"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </Block>
  );
}

/* ── values: statement + accordion left, photo right ─────────────────── */
const VALUES = [
  {
    title: "a place to plae",
    body: "we're all learning how to plae. no levels, no rules, just movement that feels good.",
  },
  {
    title: "community",
    body: "come plae with us. events, meetups and people who move like you.",
    to: "/community" as const,
  },
  {
    title: "find your plae",
    body: "not sure where to start? answer a few questions and we'll point the way.",
    to: "/find-your-plae" as const,
  },
];

export function ValuesSplit() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-3 mt-4 grid gap-4 sm:mx-4 sm:mt-6 md:grid-cols-[1.1fr_1fr] md:gap-6">
      <div className="frame flex flex-col bg-panel p-7 text-plum sm:p-8 md:min-h-[640px]">
        <p className="text-display text-[1.7rem] leading-[1.2] font-medium tracking-tight sm:text-[2.1rem]">
          come as you are, see where it takes you. the world is your plaeyard.
        </p>
        <Link to="/about" className="pill-line mt-6 self-start hover:bg-plum hover:text-cream">
          our story
        </Link>

        <div className="mt-12 md:mt-auto">
          {VALUES.map((value, i) => {
            const isOpen = open === i;
            return (
              <div key={value.title} className="border-t border-plum/15">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between py-5 text-left text-xl font-bold transition-opacity ${
                    isOpen ? "" : "opacity-55 hover:opacity-100"
                  }`}
                >
                  {value.title}
                  {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-md pb-5 text-sm leading-relaxed text-plum/75">
                      {value.body}{" "}
                      {value.to && (
                        <Link to={value.to} className="underline underline-offset-4">
                          take a look
                        </Link>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="frame aspect-[4/5] bg-tile md:aspect-auto">
        <img
          src={founderPhoto.url}
          alt="plaeyard founder"
          loading="lazy"
          className="size-full object-cover"
        />
      </div>
    </section>
  );
}
