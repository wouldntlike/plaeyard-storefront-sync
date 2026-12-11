import { Link } from "@tanstack/react-router";
import wordmarkSrc from "@/assets/plaeyard-wordmark-plum.png";
import { EmailCapture } from "./EmailCapture";
import { HalftoneLogo } from "./ui/halftone-logo";

const COLLECTIONS = [
  { label: "mats", handle: "mats" },
  { label: "water bottles", handle: "water-bottles" },
  { label: "clothing", handle: "clothing" },
];

const SOCIAL = [
  { label: "instagram", href: "https://www.instagram.com/plaeyard/" },
  { label: "tiktok", href: "https://www.tiktok.com/@plaeyard" },
];

const SUPPORT = [
  { label: "order support", to: "/order-support" },
  { label: "shipping & returns", to: "/shipping-returns" },
  { label: "find your plae", to: "/find-your-plae" },
] as const;

/** rhode-style footer: one inset panel, giant wordmark, then newsletter + link columns. */
export function SiteFooter() {
  return (
    <footer id="site-footer" className="mx-3 mt-4 mb-3 sm:mx-4 sm:mt-6 sm:mb-4">
      <div className="frame bg-panel text-plum">
        <div className="px-5 pt-8 pb-6 sm:px-10 sm:pt-12 sm:pb-10">
          {/* halftone wordmark: dots part around the pointer, click sends a ripple */}
          <HalftoneLogo
            src={wordmarkSrc}
            alt="plaeyard"
            aspect={1400 / 391}
            ink="#000000"
            warm="#e395a6"
            dotGap={6}
            radius={80}
          />
        </div>

        <div className="grid border-t border-plum/20 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="px-6 py-8 sm:px-9 md:border-r md:border-plum/20">
            <p className="text-sm">be the first to plae.</p>
            <p className="mt-3 max-w-xs text-sm text-plum/70">
              sign up for launch news, community events, and all things plae.
            </p>
            <EmailCapture
              tags={["newsletter", "footer"]}
              buttonLabel="subscribe"
              className="mt-5"
            />
          </div>

          <div className="grid grid-cols-2 gap-8 px-6 py-8 sm:grid-cols-3 sm:px-9">
            <FooterColumn title="navigate">
              <li>
                <Link to="/shop" className="hover:opacity-60">
                  shop all
                </Link>
              </li>
              {COLLECTIONS.map((item) => (
                <li key={item.handle}>
                  <Link
                    to="/collection/$handle"
                    params={{ handle: item.handle }}
                    className="hover:opacity-60"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/about" className="hover:opacity-60">
                  about
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:opacity-60">
                  community
                </Link>
              </li>
            </FooterColumn>

            <FooterColumn title="social">
              {SOCIAL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-60"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </FooterColumn>

            <FooterColumn title="support">
              <li>
                <a href="mailto:support@plaeyard.com" className="hover:opacity-60">
                  support@plaeyard.com
                </a>
              </li>
              {SUPPORT.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:opacity-60">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="text-plum/60">© plaeyard {new Date().getFullYear()}</li>
            </FooterColumn>
          </div>
        </div>

        <p className="border-t border-plum/20 py-5 text-center text-xs text-plum/70">
          country/region: <span className="font-bold text-plum">united states (usd $)</span>
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="nav-link text-plum/80 hover:opacity-100">{title}</p>
      <ul className="mt-4 space-y-3 text-sm">{children}</ul>
    </div>
  );
}
