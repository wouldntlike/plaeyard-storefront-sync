import { Link } from "@tanstack/react-router";
import wordmarkAsset from "@/assets/plaeyard-wordmark.png.asset.json";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="overflow-hidden bg-plum pt-16 text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-lg">
          <h3 className="text-display text-3xl text-cream">the world is your plaeyard.</h3>
          <p className="mt-2 text-base text-cream/65">come as you are, see where it takes you.</p>
        </div>

        <div className="mt-12 flex flex-col gap-10 sm:flex-row sm:justify-start sm:gap-20">
          <div>
            <p className="label-caps text-[10px] text-cream/50">explore</p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>
                <Link to="/shop" className="hover:text-blush">
                  shop all
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$handle"
                  params={{ handle: "foundation-mat" }}
                  className="hover:text-blush"
                >
                  mats
                </Link>
              </li>
              <li>
                <Link
                  to="/product/$handle"
                  params={{ handle: "plae-bottle-1" }}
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
                <a href="mailto:support@plaeyard.com" className="hover:text-blush">
                  support@plaeyard.com
                </a>
              </li>
              <li>
                <Link to="/order-support" className="hover:text-blush">
                  order support
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-blush">
                  shipping &amp; returns
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="label-caps text-[10px] text-cream/50">socials</p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>
                <a
                  href="https://www.instagram.com/plaeyard/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blush"
                >
                  instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@plaeyard?_r=1&_t=ZT-99p6jDty0Bp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blush"
                >
                  tiktok
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blush"
                >
                  youtube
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
          className="mx-auto w-[84%] max-w-none translate-y-[calc(14%-50px)] opacity-100 brightness-0 invert-[0.92] sepia-[0.15]"
        />
      </div>
    </footer>
  );
}
