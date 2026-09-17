import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Music2 } from "lucide-react";
import wordmarkAsset from "@/assets/plaeyard-wordmark.png.asset.json";
import { EmailCapture } from "./EmailCapture";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-plum pt-16 text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-4">
        <div className="flex items-start gap-3">
          {[
            { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/plaeyard/" },
            { icon: Music2, label: "TikTok", href: "https://tiktok.com" },
            { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              onClick={(e) => {
                // Preview iframes often block window.open; fall back to same-tab navigation.
                if (!e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey) {
                  e.preventDefault();
                  const win = window.open(href, "_blank");
                  if (!win) window.location.assign(href);
                }
              }}
              className="flex size-10 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream/20"
            >
              <Icon className="size-[18px]" />
            </a>
          ))}
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-display text-2xl text-cream">join the VIP list</h3>
          <p className="mt-2 text-sm text-cream/65">
            early drops, restocks, and the occasional slow morning playlist.
          </p>
          <EmailCapture
            tags={["notify-request"]}
            buttonLabel="join"
            tone="dark"
            className="mt-5"
          />
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="label-caps text-[10px] text-cream/50">explore</p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>
                <Link to="/shop" className="hover:text-blush">
                  shop all
                </Link>
              </li>
              <li>
                <Link to="/collection/$handle" params={{ handle: "mats" }} className="hover:text-blush">
                  mats
                </Link>
              </li>
              <li>
                <Link
                  to="/collection/$handle"
                  params={{ handle: "water-bottles" }}
                  className="hover:text-blush"
                >
                  water bottles
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blush">
                  about
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label-caps text-[10px] text-cream/50">contact</p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>
                <a href="mailto:hello@plaeyard.com" className="hover:text-blush">
                  hello@plaeyard.com
                </a>
              </li>
              <li>
                <a href="mailto:support@plaeyard.com" className="hover:text-blush">
                  order support
                </a>
              </li>
              <li>
                <a
                  href="https://rttq6t-id.myshopify.com/policies/shipping-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blush"
                >
                  shipping &amp; returns
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <img
          src={wordmarkAsset.url}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1920}
          height={537}
          className="w-[112%] max-w-none -translate-x-[6%] translate-y-[14%] opacity-100 brightness-0 invert-[0.92] sepia-[0.15]"
        />
      </div>
    </footer>
  );
}
