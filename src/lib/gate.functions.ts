import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl, useSession } from "@tanstack/react-start/server";
import { createHash, timingSafeEqual } from "node:crypto";

type GateSession = { unlocked?: boolean };

function sessionConfig() {
  return {
    password: process.env["SESSION_SECRET"]!,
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

// Launch switch: true = the full store is public on every domain.
// Set back to false to put the coming-soon page (with password unlock) in front again.
const STORE_IS_LIVE = true;

export const getGateStatus = createServerFn({ method: "GET" }).handler(async () => {
  if (STORE_IS_LIVE) return { unlocked: true };
  if (isPreviewHost(getRequestUrl().hostname)) return { unlocked: true };
  const session = await useSession<GateSession>(sessionConfig());
  return { unlocked: !!session.data.unlocked };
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
