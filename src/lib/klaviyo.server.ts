/**
 * Klaviyo email capture. Server-only.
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

export async function sendToKlaviyo(
  email: string,
  tags: string[],
  extra: Record<string, unknown> = {},
): Promise<KlaviyoResult> {
  const companyId = process.env["KLAVIYO_COMPANY_ID"]?.trim() || DEFAULT_COMPANY_ID;
  const listId = process.env["KLAVIYO_LIST_ID"]?.trim() || DEFAULT_LIST_ID;
  const source = tags[0] ?? "site";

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
