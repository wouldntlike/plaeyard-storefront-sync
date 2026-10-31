import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { matchesKeywords, matchingProducts, SEARCH_PAGES } from "./site-search";
import { type ShopifyProduct } from "./shopify";

describe("site keyword search", () => {
  test("matches typed keywords without case sensitivity", () => {
    assert.equal(matchesKeywords("foundation yoga mat", "  YOGA mat "), true);
    assert.equal(matchesKeywords("foundation yoga mat", "bottle"), false);
    assert.equal(matchesKeywords("foundation yoga mat", " "), false);
  });
  test("finds the about page by founder keyword", () => {
    assert.deepEqual(SEARCH_PAGES.filter((page) => matchesKeywords(`${page.title} ${page.keywords}`, "founder")).map((page) => page.to), ["/about"]);
  });
  test("a color-specific product matches only its selected color", () => {
    const product: ShopifyProduct = {
      cardVariantId: "pink",
      node: {
        id: "bottle:pink", handle: "plae-bottle", title: "plae bottle", description: "water bottle", descriptionHtml: "", availableForSale: true,
        priceRange: { minVariantPrice: { amount: "38", currencyCode: "USD" } }, images: { edges: [] }, options: [],
        variants: { edges: ["pink", "cream"].map((color) => ({ node: { id: color, title: color, price: { amount: "38", currencyCode: "USD" }, availableForSale: true, selectedOptions: [{ name: "color", value: color }] } })) },
      },
    };
    assert.equal(matchingProducts([product], "pink bottle").length, 1);
    assert.equal(matchingProducts([product], "cream").length, 0);
  });
});