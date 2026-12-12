import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl, useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual } from "node:crypto";

type GateSession = { unlocked?: boolean; previewGate?: boolean };

// Cookie-signing secret. Uses SESSION_SECRET when set (32+ chars); otherwise derives one
// from SITE_PASSWORD, so changing the password also signs everyone out.
function sessionSecret() {
  const explicit = process.env["SESSION_SECRET"]?.trim();
  if (explicit && explicit.length >= 32) return explicit;
  const seed = process.env["SITE_PASSWORD"]?.trim() || "plaeyard-gate-locked";
  return createHash("sha256").update(`plaeyard-gate:${seed}`, "utf8").digest("hex");
}

function sessionConfig() {
  return {
    password: sessionSecret(),
    name: "plaeyard-gate",
    maxAge: 60 * 60 * 24 * 30,
    // "none" so the unlock cookie also works inside the editor preview frame.
    cookie: { httpOnly: true, secure: true, sameSite: "none" as const, path: "/" },
  };
}

function passwordMatches(input: string, expected: string) {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

// Editor preview hosts skip the gate so the owner can edit; published domains stay gated.
function isPreviewHost(hostname: string) {
  const h = hostname.toLowerCase();
  if (h === "localhost" || h === "127.0.0.1") return true;
  // Vercel preview URLs skip the gate; the real domain (plaeyard.com) stays gated.
  if (h.endsWith(".vercel.app")) return true;
  if (h.endsWith(".lovableproject.com") || h.endsWith(".lovableproject-dev.com")) return true;
  if (/^project--[^.]+-dev\.lovable\.app$/.test(h)) return true;
  const first = h.split(".")[0] ?? "";
  return (
    /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(first) &&
    (h.endsWith(".lovable.app") || h.endsWith(".gpt-eng.com") || h.endsWith(".gptengineer.run"))
  );
}

// Launch switch: set the STORE_IS_LIVE env var to "true" in Vercel to open the full store
// to everyone. Anything else (or unset) keeps the coming-soon page + password in front.
function storeIsLive() {
  return process.env["STORE_IS_LIVE"]?.trim().toLowerCase() === "true";
}

export const getGateStatus = createServerFn({ method: "GET" }).handler(async () => {
  if (storeIsLive()) return { unlocked: true };
  const url = getRequestUrl();
  const session = await useSession<GateSession>(sessionConfig());
  if (session.data.unlocked) return { unlocked: true };
  if (isPreviewHost(url.hostname)) {
    // Preview URLs skip the gate, unless opened once with ?gate=on to test the locked view
    // (?gate=off turns it back off for that browser).
    const flag = url.searchParams.get("gate");
    if (flag === "on" && !session.data.previewGate) await session.update({ previewGate: true });
    if (flag === "off" && session.data.previewGate) await session.update({ previewGate: false });
    const previewGate = flag === "on" || (flag !== "off" && !!session.data.previewGate);
    return { unlocked: !previewGate };
  }
  return { unlocked: false };
});

export const unlockSite = createServerFn({ method: "POST" })
  .inputValidator((data: { password: string }) => ({ password: String(data?.password ?? "").trim() }))
  .handler(async ({ data }) => {
    const expected = process.env["SITE_PASSWORD"]?.trim();
    if (!expected || !passwordMatches(data.password, expected)) return { ok: false as const };
    const session = await useSession<GateSession>(sessionConfig());
    await session.update({ unlocked: true });
    return { ok: true as const };
  });
