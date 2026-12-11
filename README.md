# Plaeyard Storefront

Build the Plaeyard storefront as a custom frontend on top of my connected Shopify store, using the Shopify Storefront API for live products, cart, and checkout. Match this exact design — it's already finished and approved, don't reinterpret it.

BRAND

- Name: Plaeyard, lowercase wordmark "plaeyard" as the logo image (I'll upload the file)

- Colors: plum #381521 (text, buttons, dark sections), blush #E395A6 (accent/hero), cream #FBF7F5 (background)

- Headings: bold, tight-tracked grotesk (Helvetica Neue Bold / Inter Bold), all lowercase copy

- Body text: clean sans-serif (Manrope), medium weight

- Buttons: full pill shape, no border, plum background with cream text as primary style

- Product cards: rounded corners (18px), soft shadow, image on top, name + one-line descriptor + price below

SITE STRUCTURE

1. Announcement marquee bar, plum background, scrolling text: "free US shipping on orders over $75"

2. Header: sticky, cream/blurred background, wordmark logo centered, nav (Shop, About) on left, Search/Account/Cart icons on right

3. Hero: full-bleed photo background (I'll upload — beach photo, model hugging the mat), dark gradient overlay at the bottom for legibility, headline "come as you are." in bold cream text, one-line subcopy, pill CTA button "SHOP THE COLLECTION" linking to the shop page

4. "the collection" section: horizontally scrollable row of ALL products pulled live from Shopify, each card showing image, name, price, and a BUY button that adds to cart — except any product that is sold out (check Shopify's `availableForSale`), which shows a "coming soon" tag and a "NOTIFY ME" button instead of BUY

5. Two category tiles below: "Mats" and "Water Bottles", each linking to its Shopify collection (collection handles: mats, water-bottles)

6. Three-column values section on plum background: "simple", "durable", "yours" with one short sentence each

7. Email signup band: headline "be first when the bottles drop.", email input + SUBSCRIBE button (write to Shopify customer list, tag "newsletter")

8. Footer: plum background — social icons on the left, "join the VIP list" email capture in the middle (tag new customers "notify-request"), Explore + Contact link columns, and the full plaeyard wordmark logo running across the bottom of the footer, cropped edge-to-edge

PRODUCT PAGES

- Image gallery, name, price, variant picker (color), quantity, ADD TO CART

- If the product/variant is sold out, replace ADD TO CART with a NOTIFY ME email capture that creates a Shopify customer tagged "notify-<product-handle>" so I can email them when it restocks

CART & CHECKOUT

- Slide-out cart drawer, live Shopify cart via Storefront API

- Checkout button redirects to Shopify's own hosted checkout (do not build custom payment handling)

TECH

- Use the Shopify Storefront API for all product/collection/cart data — nothing hardcoded

- Mobile-first, fully responsive

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c1e5935b-92c8-47d4-8c12-c313cd078c3f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
