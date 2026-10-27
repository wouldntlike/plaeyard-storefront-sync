/**
 * Klaviyo email capture. Server-only.
 *
 * Requires KLAVIYO_PRIVATE_API_KEY (pk_...). Optional KLAVIYO_LIST_ID subscribes
 * the profile to a specific list with single opt-in consent.
 */
const KLAVIYO_API = "https://a.klaviyo.com/api";
const REVISION = "2024-10-15";

type KlaviyoResult = { ok: boolean; error?: string };

function headers(key: string) {
  return {
    Authorization: `Klaviyo-API-Key ${key}`,
    "Content-Type": "application/json",
    accept: "application/json",
    revision: REVISION,
  };
}

async function post(path: string, key: string, body: unknown): Promise<KlaviyoResult> {
  const res = await fetch(`${KLAVIYO_API}${path}`, {
    method: "POST",
    headers: headers(key),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    console.error(`Klaviyo request failed [${res.status}] ${path}: ${text}`);
    return { ok: false, error: `Klaviyo request failed [${res.status}]` };
  }
  return { ok: true };
}

export async function sendToKlaviyo(email: string, tags: string[], extra: Record<string, unknown> = {}): Promise<KlaviyoResult> {
  const key = process.env["KLAVIYO_PRIVATE_API_KEY"] ?? "";
  if (!key) return { ok: false, error: "Klaviyo is not configured." };

  const listId = process.env["KLAVIYO_LIST_ID"] ?? "";

  // Upsert the profile with the capture source tags as custom properties.
  const upsert = await post("/profile-import", key, {
    data: {
      type: "profile",
      attributes: {
        email,
        properties: {
          plaeyard_tags: tags,
          plaeyard_source: tags[0] ?? "site",
          ...extra,
        },
      },
    },
  });
  if (!upsert.ok) return upsert;

  if (!listId) return { ok: true };

  return post("/profile-subscription-bulk-create-jobs", key, {
    data: {
      type: "profile-subscription-bulk-create-job",
      attributes: {
        profiles: {
          data: [
            {
              type: "profile",
              attributes: {
                email,
                subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } },
              },
            },
          ],
        },
        historical_import: false,
      },
      relationships: { list: { data: { type: "list", id: listId } } },
    },
  });
}
