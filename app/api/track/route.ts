import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/service";

function formatTimestamp(input: string | null | undefined): string {
  if (!input) return "";
  const parsed = new Date(input);
  if (Number.isNaN(parsed.getTime())) return String(input);
  return parsed.toISOString().slice(0, 16).replace("T", " ");
}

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

    const supabase = createServiceClient();

    const { data, error } = await supabase.rpc("get_public_shipment_tracking", {
      p_number: rawNumber,
    });

    if (error) {
      console.error("RPC track lookup error:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "Tracking is temporarily unavailable. Please try again shortly.",
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          ok: false,
          error: "Tracking number not found. Please check and try again.",
        },
        { status: 404 }
      );
    }

    const rawEvents = Array.isArray(data.events) ? data.events : [];
    const formattedEvents = rawEvents.map((ev: any) => ({
      timestamp: formatTimestamp(ev.created_at),
      status: ev.status,
      location: ev.remarks || "",
    }));

    const fallbackTime = formatTimestamp(
      data.updatedAt || data.bookedAt || data.createdAt
    );
    const lastEventTime =
      formattedEvents.length > 0 ? formattedEvents[0].timestamp : fallbackTime;

    return NextResponse.json({
      ok: true,
      data: {
        trackingNumber: data.trackingNumber,
        ucsRefNumber: data.ucsRefNumber,
        courier: data.courier || "UCS Own Fleet",
        origin: data.origin || "",
        destination: data.destination || "",
        serviceType: data.serviceType || "",
        status: data.status,
        lastUpdate: lastEventTime,
        events:
          formattedEvents.length > 0
            ? formattedEvents
            : [
                {
                  timestamp: formatTimestamp(data.createdAt),
                  status: data.status,
                  location: "Shipment created and booked.",
                },
              ],
      },
    });
  } catch (err: any) {
    console.error("Unhandled /api/track error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Tracking is temporarily unavailable. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}