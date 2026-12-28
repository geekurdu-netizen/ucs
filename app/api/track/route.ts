import { NextResponse } from "next/server";

// Proxy to the UCS portal's public tracking API (it sends no CORS headers).
const PORTAL_API = "https://app.ucs.com.pk/api/public/track";
const UPSTREAM_TIMEOUT_MS = 30_000;

export const dynamic = "force-dynamic";
// Function time limit on Vercel; must stay above the upstream timeout.
export const maxDuration = 45;

/*
 * Per-visitor limit. The portal sees every visitor as this one server, so one
 * visitor must not use up the shared allowance. The counter lives in memory,
 * so it applies per server instance.
 */
const LIMIT = 5;
const WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

/** Returns 0 if allowed, otherwise the seconds to wait. */
function retryAfterFor(ip: string): number {
  const now = Date.now();
  if (hits.size > 5000) {
    hits.forEach((times, key) => {
      if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
    });
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return Math.ceil((recent[0] + WINDOW_MS - now) / 1000);
  }
  recent.push(now);
  hits.set(ip, recent);
  return 0;
}

// These courier names are never shown to visitors.
const HIDDEN_COURIERS = /call[\s_-]*courier|post[\s_-]*ex/gi;

const clean = (value: unknown): string =>
  typeof value === "string" ? value.replace(HIDDEN_COURIERS, "UCS").trim() : "";

function reply(body: object, status: number, retryAfter?: string | null) {
  const headers: Record<string, string> = { "Cache-Control": "no-store" };
  if (retryAfter) headers["Retry-After"] = retryAfter;
  return NextResponse.json(body, { status, headers });
}

const ERRORS: Record<number, string> = {
  400: "Invalid tracking number.",
  404: "Shipment not found.",
  429: "Too many requests. Please try again shortly.",
};
const UNAVAILABLE = "Tracking is temporarily unavailable. Please try again shortly.";

export async function GET(req: Request) {
  const number = new URL(req.url).searchParams.get("number")?.trim();
  if (!number || number.length > 100) {
    return reply({ error: ERRORS[400] }, 400);
  }

  // Vercel sets these headers itself, so visitors cannot spoof them there.
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";
  const wait = retryAfterFor(ip);
  if (wait) return reply({ error: ERRORS[429] }, 429, String(wait));

  try {
    const res = await fetch(
      `${PORTAL_API}?trackingNumber=${encodeURIComponent(number)}`,
      { cache: "no-store", signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) }
    );

    if (!res.ok) {
      if (!ERRORS[res.status]) console.error("Portal tracking status:", res.status);
      return reply(
        { error: ERRORS[res.status] ?? UNAVAILABLE },
        res.status,
        res.headers.get("retry-after")
      );
    }

    const data = await res.json();
    const shipment = data?.shipment;
    if (!shipment) throw new Error("Portal response has no shipment");

    // Copy only the public fields, so nothing else can reach the browser.
    return reply(
      {
        shipment: {
          tracking_number: String(shipment.tracking_number ?? number),
          status: clean(shipment.status),
          courier_name: clean(shipment.courier_name) || "UCS",
          destination_city:
            clean(shipment.destination_city_current) ||
            clean(shipment.destination_city),
        },
        events: (Array.isArray(data.events) ? data.events : []).map((e: any) => ({
          status: clean(e?.status),
          created_at: typeof e?.created_at === "string" ? e.created_at : "",
        })),
      },
      200
    );
  } catch (err) {
    console.error("/api/track error:", err);
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    return reply({ error: UNAVAILABLE }, timedOut ? 504 : 502);
  }
}
