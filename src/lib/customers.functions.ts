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
    if (!token) {
      return { ok: false, message: "Store admin access is not configured." };
    }

    const endpoint = `https://${SHOP_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;

    const call = async (query: string, variables: Record<string, unknown>) => {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
        body: JSON.stringify({ query, variables }),
      });
      if (!res.ok) {
        const body = await res.text();
        console.error(`Shopify admin request failed [${res.status}]: ${body}`);
        throw new Error(`Shopify admin request failed [${res.status}]`);
      }
      return res.json();
    };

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
      return { ok: false, message: errors[0]?.message ?? "something went wrong." };
    } catch (error) {
      console.error(error);
      return { ok: false, message: "something went wrong. try again." };
    }
  });
