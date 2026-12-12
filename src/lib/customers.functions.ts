import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { SHOPIFY_API_VERSION, SHOPIFY_STORE_PERMANENT_DOMAIN as SHOP_DOMAIN } from "./shopify";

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
    // Klaviyo is the primary email destination.
    let klaviyoOk = false;
    if (process.env["KLAVIYO_PRIVATE_API_KEY"]) {
      const { sendToKlaviyo } = await import("./klaviyo.server");
      const result = await sendToKlaviyo(data.email, data.tags);
      klaviyoOk = result.ok;
    }

    // Prefer a dedicated admin token (raw shpat_...). The connector's online
    // token is stored as a JSON blob ({ access_token, scope, ... }) and lacks
    // write_customers — unwrap it as a fallback so the call at least works
    // once a customer-scoped token is provided.
    const raw =
      process.env["SHOPIFY_ADMIN_TOKEN"] ??
      process.env["SHOPIFY_ONLINE_ACCESS_TOKEN:user:zoUhcNywxSZrsSs14IgvvJUP85a2"] ??
      process.env["SHOPIFY_ACCESS_TOKEN"] ??
      "";
    let token = raw;
    if (raw.startsWith("{")) {
      try {
        token = JSON.parse(raw).access_token ?? "";
      } catch {
        token = "";
      }
    }
    if (!token) {
      return klaviyoOk
        ? { ok: true, message: "you're on the list." }
        : { ok: false, message: "email signup is not configured yet." };
    }

    const endpoint = `https://${SHOP_DOMAIN}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;

    const call = async (query: string, variables: Record<string, unknown>) => {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
        body: JSON.stringify({ query, variables }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        console.error(`Shopify admin request failed [${res.status}]:`, json ?? res.statusText);
        throw new Error(`Shopify admin request failed [${res.status}]`);
      }
      if (json?.errors) {
        console.error("Shopify admin GraphQL errors:", JSON.stringify(json.errors));
      }
      return json;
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
      return klaviyoOk
        ? { ok: true, message: "you're on the list." }
        : { ok: false, message: "something went wrong. try again." };
    } catch (error) {
      console.error(error);
      return klaviyoOk
        ? { ok: true, message: "you're on the list." }
        : { ok: false, message: "something went wrong. try again." };
    }
  });
