import { describe, expect, test } from "bun:test";
import { matchesKeywords, matchingProducts, SEARCH_PAGES } from "./site-search";
import { type ShopifyProduct } from "./shopify";

describe("site keyword search", () => {
  test("matches typed keywords without case sensitivity", () => {
    expect(matchesKeywords("foundation yoga mat", "  YOGA mat ")).toBe(true);
    expect(matchesKeywords("foundation yoga mat", "bottle")).toBe(false);
    expect(matchesKeywords("foundation yoga mat", " ")).toBe(false);
  });
  test("finds the about page by founder keyword", () => {
    expect(SEARCH_PAGES.filter((page) => matchesKeywords(`${page.title} ${page.keywords}`, "founder")).map((page) => page.to)).toEqual(["/about"]);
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
    expect(matchingProducts([product], "pink bottle")).toHaveLength(1);
    expect(matchingProducts([product], "cream")).toHaveLength(0);
  });
});