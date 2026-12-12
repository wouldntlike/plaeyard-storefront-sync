import { toast } from "sonner";

export const SHOPIFY_API_VERSION = "2025-07";
// Storefront API settings. Set VITE_SHOPIFY_STORE_DOMAIN and
// VITE_SHOPIFY_STOREFRONT_TOKEN (e.g. in Vercel env vars) to override the
// defaults without a code change. The Storefront token is a public,
// read-only token meant for browser use; never put an Admin (shpat_) token here.
export const SHOPIFY_STORE_PERMANENT_DOMAIN =
  import.meta.env["VITE_SHOPIFY_STORE_DOMAIN"] || "rttq6t-id.myshopify.com";
export const SHOPIFY_STOREFRONT_URL = `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`;
export const SHOPIFY_STOREFRONT_TOKEN =
  import.meta.env["VITE_SHOPIFY_STOREFRONT_TOKEN"] || "019a938c794a0134fb8db280cefb3f26";

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    descriptionHtml: string;
    handle: string;
    availableForSale: boolean;
    priceRange: {
      minVariantPrice: { amount: string; currencyCode: string };
    };
    images: {
      edges: Array<{ node: { url: string; altText: string | null } }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: { amount: string; currencyCode: string };
          availableForSale: boolean;
          selectedOptions: Array<{ name: string; value: string }>;
          image?: { url: string; altText: string | null } | null;
        };
      }>;
    };
    options: Array<{ name: string; values: string[] }>;
  };
  /** set when this card represents one color of a multi-color product */
  cardVariantId?: string;
}

const PRODUCT_FIELDS = `
  id
  title
  description
  descriptionHtml
  handle
  availableForSale
  priceRange { minVariantPrice { amount currencyCode } }
  images(first: 8) { edges { node { url altText } } }
  variants(first: 20) {
    edges {
      node {
        id
        title
        price { amount currencyCode }
        availableForSale
        selectedOptions { name value }
        image { url altText }
      }
    }
  }
  options { name values }
`;

export const STOREFRONT_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges { node { ${PRODUCT_FIELDS} } }
    }
  }
`;

export const PRODUCT_BY_HANDLE_QUERY = `
  query GetProduct($handle: String!) {
    product(handle: $handle) { ${PRODUCT_FIELDS} }
  }
`;

export const COLLECTION_QUERY = `
  query GetCollection($handle: String!, $first: Int!) {
    collection(handle: $handle) {
      title
      description
      products(first: $first) {
        edges { node { ${PRODUCT_FIELDS} } }
      }
    }
  }
`;

export async function storefrontApiRequest(query: string, variables: Record<string, unknown> = {}) {
  const response = await fetch(SHOPIFY_STOREFRONT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (response.status === 402) {
    toast.error("Shopify: Payment required", {
      description:
        "Shopify API access requires an active Shopify billing plan. Visit https://admin.shopify.com to upgrade.",
    });
    return;
  }

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();

  if (data.errors) {
    throw new Error(
      `Error calling Shopify: ${data.errors.map((e: { message: string }) => e.message).join(", ")}`,
    );
  }

  return data;
}

// Store descriptions carry both a tagline and a run of specs (dimensions,
// weight, materials). The product page shows the tagline and keeps the specs
// behind a click, so size details don't sit under the price.
const SPEC_MARKER =
  /(dimensions?\s*:|approx(?:\.|imately)?\s|\d+(?:\.\d+)?\s*(?:cm|mm|kg|oz|ml|cc|lbs?|inches?|in)\b|\d+(?:\.\d+)?\s*[×x]\s*\d+|\d+(?:\.\d+)?\s*[”"'])/i;

export function splitDescription(description: string) {
  const text = description ?? "";
  const marker = text.search(SPEC_MARKER);
  if (marker < 0) return { tagline: text.trim(), details: "" };

  // Start the specs at the beginning of the sentence that holds them, so a
  // line like "100% cotton · heavyweight 13 oz bull denim" stays whole.
  let start = 0;
  const boundary = /\.\s+/g;
  let match: RegExpExecArray | null;
  while ((match = boundary.exec(text.slice(0, marker))) !== null) {
    start = match.index + match[0].length;
  }
  if (start === 0) start = marker;

  return {
    tagline: text.slice(0, start).trim(),
    details: text.slice(start).trim(),
  };
}

// Shopify stores descriptions as HTML: paragraphs plus the bullet lists typed
// in the admin. The plain `description` field flattens all of that into one
// run of text, so the product page reads the HTML and keeps the bullets.
const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "ul",
  "ol",
  "li",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "span",
  "h3",
  "h4",
]);

export function sanitizeHtml(html: string) {
  return (html ?? "")
    .replace(/<\s*(script|style)\b[\s\S]*?<\/\s*\1\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?\s*([a-zA-Z0-9]+)[^>]*>/g, (tag: string, name: string) => {
      const clean = name.toLowerCase();
      if (!ALLOWED_TAGS.has(clean)) return "";
      return tag.startsWith("</") ? `</${clean}>` : `<${clean}>`;
    });
}

type DescBlock = { tag: "p" | "ul" | "ol"; html: string };

function toBlocks(html: string): DescBlock[] {
  const clean = sanitizeHtml(html);
  const blocks: DescBlock[] = [];
  const re = /<(p|ul|ol)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let match: RegExpExecArray | null;
  let last = 0;
  while ((match = re.exec(clean)) !== null) {
    const stray = clean.slice(last, match.index).replace(/<[^>]*>/g, "").trim();
    if (stray) blocks.push({ tag: "p", html: stray });
    blocks.push({ tag: (match[1] ?? "p").toLowerCase() as DescBlock["tag"], html: match[2] ?? "" });
    last = match.index + match[0].length;
  }
  const tail = clean.slice(last).replace(/<[^>]*>/g, "").trim();
  if (tail) blocks.push({ tag: "p", html: tail });
  return blocks;
}

function decodeEntities(text: string) {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&times;/gi, "×")
    .replace(/&#(\d+);/g, (_m, n: string) => String.fromCharCode(Number(n)))
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&amp;/gi, "&");
}

function blockText(html: string) {
  return decodeEntities(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, " "));
}

// Whitespace and letter case never matter when matching a block back to the
// plain-text tagline, so both are dropped before comparing.
function key(text: string) {
  return text.replace(/\s+/g, "").toLowerCase();
}

function escapeHtml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function toParagraphs(text: string) {
  return text
    .split(/\n+/)
    .filter((line) => line.trim())
    .map((line) => `<p>${escapeHtml(line.trim())}</p>`)
    .join("");
}

export function splitDescriptionRich(
  descriptionHtml: string | undefined,
  description: string,
) {
  const plain = splitDescription(description ?? "");
  const blocks = toBlocks(descriptionHtml ?? "");

  if (!blocks.length) {
    return {
      ...plain,
      taglineHtml: toParagraphs(plain.tagline),
      detailsHtml: toParagraphs(plain.details),
    };
  }

  // The tagline is the first paragraph the user wrote; everything after it —
  // a second paragraph, the bullet lists, a care note — sits behind "details".
  let split = 0;
  let index = 0;
  for (const block of blocks) {
    index += 1;
    if (block.tag === "p" && key(blockText(block.html)) !== "") {
      split = index;
      break;
    }
  }

  const hasText = (block: DescBlock) => key(blockText(block.html)) !== "";
  const render = (list: DescBlock[]) =>
    list.map((block) => `<${block.tag}>${block.html}</${block.tag}>`).join("");

  return {
    tagline: plain.tagline,
    details: plain.details,
    taglineHtml: render(blocks.slice(0, split).filter(hasText)),
    detailsHtml: render(blocks.slice(split).filter(hasText)),
  };
}

// Display order set by the user: foundation mat, three bottles, band, tote,
// shorts, then coming-soon items. Anything not listed keeps its store order.
const PRODUCT_ORDER = [
  "foundation-mat",
  "plae-bottle-1",
  "plae-bottle-plae-berry",
  "plae-bottle-cream",
  "resistance-band",
  "plae-tote",
  "plae-short",
  "plae-sweatshirt",
  "plae-mat-towel",
];

function applyProductOrder<T extends { node: { handle: string } }>(products: T[]): T[] {
  return [...products].sort(
    (a, b) =>
      (PRODUCT_ORDER.indexOf(a.node.handle) + 1 || Infinity) -
      (PRODUCT_ORDER.indexOf(b.node.handle) + 1 || Infinity),
  );
}

export async function fetchProducts(first = 50, query?: string): Promise<ShopifyProduct[]> {
  const data = await storefrontApiRequest(STOREFRONT_QUERY, { first, query: query ?? null });
  return applyProductOrder(data?.data?.products?.edges ?? []);
}

export async function fetchProduct(handle: string): Promise<ShopifyProduct | null> {
  const data = await storefrontApiRequest(PRODUCT_BY_HANDLE_QUERY, { handle });
  const product = data?.data?.product;
  return product ? { node: product } : null;
}

// Curated collection pages: the Shopify store has no collections set up yet,
// so each category tile shows exactly these products, in this order.
const COLLECTION_FALLBACKS: Record<string, string[]> = {
  mats: ["foundation-mat"],
  "water-bottles": ["plae-bottle-1", "plae-bottle-plae-berry", "plae-bottle-cream"],
  clothing: ["plae-short", "plae-sweatshirt"],
};

export async function fetchCollection(handle: string): Promise<{
  title: string;
  description: string;
  products: ShopifyProduct[];
} | null> {
  if (handle === "coming-soon") {
    const all = await fetchProducts(50);
    return {
      title: "coming soon",
      description: "",
      products: all.filter((p) => !p.node.availableForSale),
    };
  }

  const fallback = COLLECTION_FALLBACKS[handle];
  if (fallback) {
    const all = await fetchProducts(50);
    const picked = fallback
      .map((h) => all.find((p) => p.node.handle === h))
      .filter((p): p is ShopifyProduct => !!p);
    return { title: handle.replace(/-/g, " "), description: "", products: expandColorCards(picked) };
  }

  const data = await storefrontApiRequest(COLLECTION_QUERY, { handle, first: 50 });
  const collection = data?.data?.collection;
  if (!collection) return null;
  return {
    title: collection.title,
    description: collection.description,
    products: expandColorCards(
      applyProductOrder(
        ((collection.products?.edges ?? []) as ShopifyProduct[]).filter(
          (p) => p.node.availableForSale,
        ),
      ),
    ),
  };
}

// Customer-facing color names for variant titles stored in Shopify.
const COLOR_LABELS: Record<string, string> = {
  "plae berry": "raspberry",
  burgundy: "raspberry",
  beige: "cream",
  pink: "pink",
};
export function colorLabel(variantTitle: string) {
  const key = variantTitle.trim().toLowerCase();
  return COLOR_LABELS[key] ?? key;
}
export function colorSlug(variantTitle: string) {
  return colorLabel(variantTitle).replace(/\s+/g, "-");
}

// Products whose colors each get their own card on listing pages.
const SPLIT_BY_COLOR = (handle: string) => handle.startsWith("plae-bottle");
const SPLIT_ORDER = ["pink", "raspberry", "cream"];

export function expandColorCards(products: ShopifyProduct[]): ShopifyProduct[] {
  return products.flatMap((p) => {
    const variants = p.node.variants.edges.map((e) => e.node);
    if (!SPLIT_BY_COLOR(p.node.handle) || variants.length < 2) return [p];
    return [...variants]
      .sort(
        (a, b) =>
          (SPLIT_ORDER.indexOf(colorLabel(a.title)) + 1 || 99) -
          (SPLIT_ORDER.indexOf(colorLabel(b.title)) + 1 || 99),
      )
      .map((v) => {
        const rest = p.node.images.edges.filter((e) => e.node.url !== v.image?.url);
        return {
          cardVariantId: v.id,
          node: {
            ...p.node,
            id: `${p.node.id}:${v.id}`,
            title: colorLabel(v.title) === "pink" ? "plae bottle" : "plae bottle\u00a0",
            availableForSale: v.availableForSale,
            priceRange: { minVariantPrice: v.price },
            images: { edges: v.image ? [{ node: v.image }, ...rest] : p.node.images.edges },
          },
        };
      });
  });
}

export function formatPrice(amount: string, currencyCode: string) {
  const value = Number.parseFloat(amount);
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch {
    return `${currencyCode} ${value.toFixed(2)}`;
  }
}
