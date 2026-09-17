import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SHOPIFY_API_VERSION = "2025-07";
const SHOP_DOMAIN = "rttq6t-id.myshopify.com";

const CUSTOMER_CREATE = `
  mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer { id email }
      userErrors { field message }
    }
  }
`;

const CUSTOMER_SEARCH = `
  query findCustomer($query: String!) {
    customers(first: 1, query: $query) {
      edges { node { id tags } }
    }
  }
`;

const CUSTOMER_UPDATE_TAGS = `
  mutation tagsAdd($id: ID!, $tags: [String!]!) {
    tagsAdd(id: $id, tags: $tags) {
      userErrors { field message }
    }
  }
`;

// Storefront API fallback (works with the public storefront token).
// Creates a subscribed customer without tags; a random password is set
// because the Storefront API requires one.
const STOREFRONT_CUSTOMER_CREATE = `
  mutation customerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer { id email }
      customerUserErrors { field message }
    }
  }
`;

/**
 * Adds an email to the Shopify customer list with the given tags.
 * Used by the newsletter band, the footer VIP list, and product "notify me" captures.
 */
export const subscribeEmail = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z
      .object({
        email: z.string().email(),
        tags: z.array(z.string().min(1)).min(1).max(5),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const token = process.env["SHOPIFY_ACCESS_TOKEN"];

    const adminEndpoint = `https://${SHOP_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;

    const call = async (query: string, variables: Record<string, unknown>) => {
      const res = await fetch(adminEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token ?? "" },
        body: JSON.stringify({ query, variables }),
      });
      if (!res.ok) {
        const body = await res.text();
        console.error(`Shopify admin request failed [${res.status}]: ${body}`);
        throw new Error(`Shopify admin request failed [${res.status}]`);
      }
      return res.json();
    };

    // Fallback: Storefront API customerCreate (no tags, but always works
    // with the public storefront token). Ensures signups land in the
    // Shopify customer list even if the admin token is unavailable.
    const storefrontFallback = async () => {
      const res = await fetch(
        `https://${SHOP_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Shopify-Storefront-Access-Token": "019a938c794a0134fb8db280cefb3f26",
          },
          body: JSON.stringify({
            query: STOREFRONT_CUSTOMER_CREATE,
            variables: {
              input: {
                email: data.email,
                password: crypto.randomUUID() + "Aa1!",
                acceptsMarketing: true,
              },
            },
          }),
        },
      );
      const json = await res.json();
      const errs = json?.data?.customerCreate?.customerUserErrors ?? [];
      if (json?.data?.customerCreate?.customer) {
        return { ok: true, message: "you're on the list." };
      }
      if (errs.some((e: { message: string }) => e.message.toLowerCase().includes("taken"))) {
        return { ok: true, message: "you're already on the list." };
      }
      console.error("storefront customerCreate failed:", errs);
      return { ok: false, message: errs[0]?.message ?? "something went wrong." };
    };

    if (!token) {
      return storefrontFallback();
    }

    try {
      const created = await call(CUSTOMER_CREATE, {
        input: {
          email: data.email,
          tags: data.tags,
          emailMarketingConsent: {
            marketingState: "SUBSCRIBED",
            marketingOptInLevel: "SINGLE_OPT_IN",
          },
        },
      });

      const errors = created?.data?.customerCreate?.userErrors ?? [];
      if (created?.data?.customerCreate?.customer) {
        return { ok: true, message: "you're on the list." };
      }

      const alreadyExists = errors.some((e: { message: string }) =>
        e.message.toLowerCase().includes("taken"),
      );

      if (alreadyExists) {
        const found = await call(CUSTOMER_SEARCH, { query: `email:${data.email}` });
        const id = found?.data?.customers?.edges?.[0]?.node?.id;
        if (id) {
          await call(CUSTOMER_UPDATE_TAGS, { id, tags: data.tags });
          return { ok: true, message: "you're on the list." };
        }
        return { ok: true, message: "you're already on the list." };
      }

      console.error("customerCreate failed:", errors);
      return storefrontFallback();
    } catch (error) {
      console.error(error);
      return storefrontFallback();
    }
  });
