import { colorLabel, type ShopifyProduct } from "./shopify";

export const SEARCH_PAGES = [
  { title: "shop all", to: "/shop", keywords: "shop products gear collection" },
  { title: "mats", to: "/collection/mats", keywords: "mat yoga foundation" },
  { title: "water bottles", to: "/collection/water-bottles", keywords: "bottle hydration water pink cream raspberry" },
  { title: "clothing", to: "/collection/clothing", keywords: "clothes apparel shorts sweatshirt" },
  { title: "coming soon", to: "/collection/coming-soon", keywords: "coming to plae restock sold out" },
  { title: "about", to: "/about", keywords: "about us founder alyssa story what plae means" },
  { title: "community events", to: "/community", keywords: "community events movement" },
  { title: "find your plae", to: "/find-your-plae", keywords: "quiz questionnaire find your plae" },
  { title: "plae me?", to: "/plae-me", keywords: "scratch surprise plae me" },
  { title: "shipping & returns", to: "/shipping-returns", keywords: "delivery shipping returns tax policy final sale" },
  { title: "order support", to: "/order-support", keywords: "contact help order support" },
] as const;

export function matchesKeywords(text: string, query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return terms.length > 0 && terms.every((term) => text.toLowerCase().includes(term));
}

export function matchingProducts(products: ShopifyProduct[], query: string) {
  return products.filter((product) => {
    const variant = product.node.variants.edges.find((edge) => edge.node.id === product.cardVariantId)?.node;
    const colors = variant
      ? [colorLabel(variant.title), ...variant.selectedOptions.map((option) => colorLabel(option.value))]
      : product.node.variants.edges.flatMap((edge) => [colorLabel(edge.node.title), ...edge.node.selectedOptions.map((option) => colorLabel(option.value))]);
    return matchesKeywords([product.node.title, product.node.handle.replace(/-/g, " "), product.node.description, ...colors, !product.node.availableForSale ? "coming soon sold out" : ""].join(" "), query);
  });
}