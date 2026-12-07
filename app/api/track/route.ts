import { NextResponse } from "next/server";

const PORTAL_TRACK_URL = "https://app.ucs.com.pk/api/track";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const rawNumber = url.searchParams.get("number")?.trim();

    if (!rawNumber) {
      return NextResponse.json(
        { ok: false, error: "Please enter a tracking or reference number." },
        { status: 400 }
      );
    }

    if (rawNumber.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Tracking number is too long." },
        { status: 400 }
      );
    }

    const upstream = await fetch(
      `${PORTAL_TRACK_URL}?number=${encodeURIComponent(rawNumber)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    const data = await upstream.json().catch(() => null);

    if (!data) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to retrieve tracking details right now. Please try again.",
        },
        { status: upstream.status || 502 }
      );
    }

    return NextResponse.json(data, { status: upstream.status });
  } catch (err) {
    console.error("Proxy /api/track error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to connect to tracking server. Please try again shortly.",
      },
      { status: 502 }
    );
  }
}