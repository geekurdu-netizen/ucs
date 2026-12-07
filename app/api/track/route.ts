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

    const selectFields = `
      id,
      ucs_ref_number,
      courier_id,
      courier_tracking_number,
      franchise_cn_number,
      status,
      shipper_city,
      consignee_city,
      service_type,
      created_at,
      booked_at,
      delivered_at,
      updated_at
    `;

    // 1. Match by ucs_ref_number
    let { data: shipment, error: shipmentError } = await supabase
      .from("shipments")
      .select(selectFields)
      .eq("ucs_ref_number", rawNumber)
      .maybeSingle();

    // 2. Match by courier_tracking_number
    if (!shipment && !shipmentError) {
      const byCourier = await supabase
        .from("shipments")
        .select(selectFields)
        .eq("courier_tracking_number", rawNumber)
        .maybeSingle();

      shipment = byCourier.data;
      shipmentError = byCourier.error;
    }

    // 3. Match by franchise_cn_number
    if (!shipment && !shipmentError) {
      const byFranchise = await supabase
        .from("shipments")
        .select(selectFields)
        .eq("franchise_cn_number", rawNumber)
        .maybeSingle();

      shipment = byFranchise.data;
      shipmentError = byFranchise.error;
    }

    if (shipmentError) {
      console.error("Track lookup error:", shipmentError);
      return NextResponse.json(
        {
          ok: false,
          error: `Lookup error: ${shipmentError.message}`,
        },
        { status: 500 }
      );
    }

    if (!shipment) {
      return NextResponse.json(
        {
          ok: false,
          error: "Tracking number not found. Please check and try again.",
        },
        { status: 404 }
      );
    }

    let courierName = "UCS Own Fleet";
    if (shipment.courier_id) {
      const { data: courier } = await supabase
        .from("couriers")
        .select("name")
        .eq("id", shipment.courier_id)
        .maybeSingle();

      if (courier?.name) {
        courierName = courier.name;
      }
    }

    const { data: events, error: eventsError } = await supabase
      .from("shipment_events")
      .select("status, remarks, created_at")
      .eq("shipment_id", shipment.id)
      .order("created_at", { ascending: false });

    if (eventsError) {
      console.error("Shipment events lookup error:", eventsError);
    }

    const formattedEvents = (events || []).map((ev) => ({
      timestamp: formatTimestamp(ev.created_at),
      status: ev.status,
      location: ev.remarks || "",
    }));

    const fallbackTimestamp = formatTimestamp(
      shipment.updated_at || shipment.booked_at || shipment.created_at
    );
    const lastEventTime =
      formattedEvents.length > 0 ? formattedEvents[0].timestamp : fallbackTimestamp;

    return NextResponse.json({
      ok: true,
      data: {
        trackingNumber:
          shipment.courier_tracking_number ||
          shipment.franchise_cn_number ||
          shipment.ucs_ref_number,
        ucsRefNumber: shipment.ucs_ref_number,
        courier: courierName,
        origin: shipment.shipper_city || "",
        destination: shipment.consignee_city || "",
        serviceType: shipment.service_type || "",
        status: shipment.status,
        lastUpdate: lastEventTime,
        events:
          formattedEvents.length > 0
            ? formattedEvents
            : [
                {
                  timestamp: formatTimestamp(shipment.created_at),
                  status: shipment.status,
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
        error: `Tracking service error: ${err?.message || "Please verify server settings and try again."}`,
      },
      { status: 500 }
    );
  }
}