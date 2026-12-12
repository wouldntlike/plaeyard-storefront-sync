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
import instagramLogo from "@/assets/instagram-logo.svg";
import igMatSquat from "@/assets/community/ig-mat-squat.jpg";
import igBottles from "@/assets/community/ig-bottles.jpg";
import igPuzzle from "@/assets/community/ig-puzzle.jpg";
import igLaptop from "@/assets/community/ig-laptop.jpg";

const INSTAGRAM = "https://www.instagram.com/plaeyard/";

/** Inset, rounded block that every rhode-style section sits in. */
function Block({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-3 mt-4 sm:mx-4 sm:mt-6 ${className}`}>{children}</section>;
}

/* ── full-width image banner, copy centred ───────────────────────────── */
// Soft light haze in one top corner so copy stays readable over the photo (sm+).
function CornerHaze({ side, rgb }: { side: "left" | "right"; rgb: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden sm:block"
      style={{
        backgroundImage: `radial-gradient(ellipse 54% 66% at ${side === "left" ? "0%" : "100%"} 0%, rgba(${rgb},0.97) 0%, rgba(${rgb},0.9) 60%, rgba(${rgb},0) 100%)`,
      }}
    />
  );
}

// Phones: copy gets its own clear band on top and the photo starts below it,
// fading in so there is no seam. sm+: photo fills the card, copy sits in a corner.
const BANNER_IMG =
  "absolute inset-x-0 bottom-0 h-[calc(100%-200px)] w-full object-cover max-sm:[-webkit-mask-image:linear-gradient(to_bottom,transparent,#000_14%)] max-sm:[mask-image:linear-gradient(to_bottom,transparent,#000_14%)] sm:inset-0 sm:h-full";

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
          className={`${BANNER_IMG} object-[62%_50%] sm:object-center`}
        />
        <CornerHaze side="left" rgb="244,244,244" />
        <div className="relative p-7 text-plum sm:w-[40%] sm:p-8 lg:p-14">
          <h2 className="section-title lg:text-[2.1rem]">your foundation to plae</h2>
          <p className="mt-3 text-sm leading-[1.27] text-plum/85">
            Movement was never meant to look the same.
            <br />
            Plae with it. Make it yours.
          </p>
          <Link
            to="/collection/$handle"
            params={{ handle: "mats" }}
            className="pill-line mt-5 hover:bg-plum hover:text-cream"
          >
            shop mats
          </Link>
        </div>
      </div>
    </Block>
  );
}

/* ── bottles: the whole photo, uncropped, beside its own copy panel ──── */
export function SplitFeature() {
  return (
    <Block>
      <div className="frame relative flex flex-col bg-[#fcf0f6] lg:aspect-[3/2] lg:flex-row">
        <div className="absolute inset-x-0 top-0 z-10 flex min-w-0 flex-col justify-start p-7 text-plum sm:p-8 lg:static lg:flex-1 lg:p-14">
          <h2 className="section-title lg:text-[2.1rem]">made for your next plae.</h2>
          <p className="mt-3 text-sm leading-[1.27] text-plum/85">
            Your bottle made for your next plae
          </p>
          <Link
            to="/collection/$handle"
            params={{ handle: "water-bottles" }}
            className="pill-line mt-5 self-start hover:bg-plum hover:text-cream"
          >
            shop bottles
          </Link>
        </div>
        {/* small phones: a little extra of the photo's own white backdrop above it, so the copy clears her head */}
        <div
          aria-hidden="true"
          className="h-12 bg-top bg-no-repeat sm:hidden"
          style={{ backgroundImage: `url(${bottlesPhoto})`, backgroundSize: "100% auto" }}
        />
        {/* full photo: natural shape on phones, full card height on larger screens */}
        <img
          src={bottlesPhoto}
          alt="Model on a plum plaeyard mat holding a cream plae bottle, with pink and raspberry bottles beside her"
          loading="lazy"
          width={1600}
          height={1877}
          className="block h-auto w-full lg:h-full lg:w-auto lg:shrink-0"
        />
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
          <h2 className="text-display text-3xl font-medium tracking-tight normal-case sm:text-[2.6rem]">
            A place to Plae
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
      <div className="frame bg-white py-7 text-plum sm:py-9">
        <div className="flex items-center justify-between gap-4 px-6 sm:px-7">
          <h2 className="section-title sm:text-[1.9rem]">you + plaeyard</h2>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-plum underline-offset-4 outline-none hover:underline focus-visible:underline"
          >
            find us on social
            <img src={instagramLogo} alt="" width={20} height={20} className="h-5 w-5" />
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
