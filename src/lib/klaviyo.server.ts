/**
 * Klaviyo email capture. Server-only.
 *
 * Preferred: KLAVIYO_PRIVATE_API_KEY (pk_..., scopes: profiles + lists +
 * subscriptions write), set in Vercel. When it's missing we fall back to the
 * public Client Subscriptions API below.
 *
 * Uses Klaviyo's public Client Subscriptions API, which only needs the account's
 * public site ID (not a secret: it ships in every Klaviyo storefront's JS) and
 * the list to subscribe to. Both can be overridden with env vars:
 *   KLAVIYO_COMPANY_ID  public API key / site ID   (default: plaeyard's)
 *   KLAVIYO_LIST_ID     list profiles are added to (default: "Email List")
 * Consent follows the list's own opt-in setting in Klaviyo (single or double).
 */
const KLAVIYO_CLIENT_API = "https://a.klaviyo.com/client/subscriptions";
const REVISION = "2024-10-15";

const DEFAULT_COMPANY_ID = "UP3NRx";
const DEFAULT_LIST_ID = "Y5nyuV";

type KlaviyoResult = { ok: boolean; error?: string };

const KLAVIYO_API = "https://a.klaviyo.com/api";

async function privatePost(key: string, path: string, body: unknown): Promise<KlaviyoResult> {
  const res = await fetch(`${KLAVIYO_API}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Klaviyo-API-Key ${key}`,
      "Content-Type": "application/vnd.api+json",
      accept: "application/vnd.api+json",
      revision: REVISION,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`Klaviyo ${path} failed [${res.status}]: ${text}`);
    return { ok: false, error: `Klaviyo request failed [${res.status}]` };
  }
  return { ok: true };
}

async function subscribeWithPrivateKey(
  key: string,
  listId: string,
  email: string,
  properties: Record<string, unknown>,
): Promise<KlaviyoResult> {
  // 1) store the source tags on the profile
  const upsert = await privatePost(key, "/profile-import", {
    data: { type: "profile", attributes: { email, properties } },
  });
  if (!upsert.ok) return upsert;
  // 2) subscribe to the list with email marketing consent
  return privatePost(key, "/profile-subscription-bulk-create-jobs", {
    data: {
      type: "profile-subscription-bulk-create-job",
      attributes: {
        custom_source: `plaeyard.com – ${String(properties["plaeyard_source"] ?? "site")}`,
        profiles: {
          data: [
            {
              type: "profile",
              attributes: { email, subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } } },
            },
          ],
        },
        historical_import: false,
      },
      relationships: { list: { data: { type: "list", id: listId } } },
    },
  });
}

export async function sendToKlaviyo(
  email: string,
  tags: string[],
  extra: Record<string, unknown> = {},
): Promise<KlaviyoResult> {
  const companyId = process.env["KLAVIYO_COMPANY_ID"]?.trim() || DEFAULT_COMPANY_ID;
  const listId = process.env["KLAVIYO_LIST_ID"]?.trim() || DEFAULT_LIST_ID;
  const source = tags[0] ?? "site";

  const privateKey = process.env["KLAVIYO_PRIVATE_API_KEY"]?.trim();
  if (privateKey) {
    return subscribeWithPrivateKey(privateKey, listId, email, {
      plaeyard_tags: tags,
      plaeyard_source: source,
      ...extra,
    });
  }

  const res = await fetch(`${KLAVIYO_CLIENT_API}?company_id=${encodeURIComponent(companyId)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/vnd.api+json",
      accept: "application/vnd.api+json",
      revision: REVISION,
    },
    body: JSON.stringify({
      data: {
        type: "subscription",
        attributes: {
          custom_source: `plaeyard.com – ${source}`,
          profile: {
            data: {
              type: "profile",
              attributes: {
                email,
                properties: {
                  plaeyard_tags: tags,
                  plaeyard_source: source,
                  ...extra,
                },
                subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
              },
            },
          },
        },
        relationships: { list: { data: { type: "list", id: listId } } },
      },
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`Klaviyo subscribe failed [${res.status}]: ${text}`);
    return { ok: false, error: `Klaviyo request failed [${res.status}]` };
  }
  return { ok: true };
}
