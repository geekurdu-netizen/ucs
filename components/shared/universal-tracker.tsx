"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

type Tracking = {
  shipment: {
    tracking_number: string;
    status: string;
    courier_name: string;
    destination_city: string;
  };
  events: { status: string; created_at: string }[];
};

const NOT_FOUND = "Tracking number not found. Please check the number.";
const TRY_AGAIN = "We couldn't get the tracking details right now. Please try again.";
// Slightly longer than the server's 30 second wait.
const CLIENT_TIMEOUT_MS = 35_000;

const label = (status: string) => status.replace(/_/g, " ");

function formatDate(value: string): string {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

/** Oldest first. Events without a date keep the position the portal gave them. */
function oldestFirst(events: Tracking["events"]): Tracking["events"] {
  const time = (e: Tracking["events"][number]) => Date.parse(e.created_at);
  const dated = events
    .filter((e) => !Number.isNaN(time(e)))
    .sort((a, b) => time(a) - time(b));
  let next = 0;
  return events.map((e) => (Number.isNaN(time(e)) ? e : dated[next++]));
}

export function UniversalTracker({ role }: { role: "public" | "admin" }) {
  const searchParams = useSearchParams();
  const autoSearchedRef = useRef(false);

  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Tracking | null>(null);
  const inFlightRef = useRef(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookupShipment(rawValue: string) {
    const trimmed = rawValue.trim();
    if (inFlightRef.current) return;
    setErr("");
    setResult(null);

    if (!trimmed) {
      setErr("Please enter a tracking or reference number.");
      return;
    }

    inFlightRef.current = true;
    setLoading(true);

    try {
      const res = await fetch(
        `/api/track?number=${encodeURIComponent(trimmed)}`,
        { cache: "no-store", signal: AbortSignal.timeout(CLIENT_TIMEOUT_MS) }
      );

      if (res.ok) {
        const json: Tracking = await res.json();
        setResult({ ...json, events: oldestFirst(json.events) });
      } else if (res.status === 404) {
        setErr(NOT_FOUND);
      } else if (res.status === 429) {
        const seconds = Number(res.headers.get("retry-after"));
        setErr(
          seconds > 0
            ? `Too many requests. Please try again in ${seconds} seconds.`
            : "Too many requests. Please try again in a minute."
        );
      } else if (res.status === 400) {
        setErr("Please check the tracking number and try again.");
      } else {
        setErr(TRY_AGAIN);
      }
    } catch {
      setErr(TRY_AGAIN);
    } finally {
      inFlightRef.current = false;
      setLoading(false);
    }
  }

  async function onTrack(e: React.FormEvent) {
    e.preventDefault();
    await lookupShipment(query);
  }

  useEffect(() => {
    if (autoSearchedRef.current) return;

    const paramNumber =
      searchParams.get("cn")?.trim() ||
      searchParams.get("number")?.trim() ||
      searchParams.get("ref")?.trim() ||
      "";

    if (paramNumber) {
      autoSearchedRef.current = true;
      setQuery(paramNumber);
      void lookupShipment(paramNumber);
    }
  }, [searchParams]);

  return (
    <div
      data-tracker-role={role}
      className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-line bg-white shadow-panel"
    >
      {/* Header section of the tracker */}
      <div className="border-t-4 border-ucsred px-6 py-10 text-center sm:px-12">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
          Track Your Shipment
        </h1>
        <p className="mt-2 text-sm text-slate2">
          Track UCS reference numbers and partner courier consignment numbers
          across Pakistan in one place.
        </p>

        <form
          onSubmit={onTrack}
          className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            readOnly={loading}
            maxLength={100}
            placeholder="e.g. UCS-12345678 or courier CN"
            aria-label="Tracking or reference number"
            className="flex-1 rounded-md border border-line bg-mist px-4 py-3.5 text-navy outline-none transition focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20"
          />
          <button
            disabled={loading || !query.trim()}
            className="btn btn-primary !px-8"
          >
            {loading ? "Tracking..." : "Track Shipment"}
          </button>
        </form>
        {loading && (
          <p role="status" className="mt-4 flex items-center justify-center gap-2.5 text-sm font-semibold text-slate2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-brand" aria-hidden />
            Checking your shipment. This can take up to 30 seconds.
          </p>
        )}
        {err && (
          <p role="alert" className="mx-auto mt-4 max-w-2xl rounded-md bg-ucsred/10 px-3 py-2.5 text-sm font-semibold text-ucsred-dark">
            {err}
          </p>
        )}
      </div>

      {/* Results section */}
      {result && (
        <div className="border-t border-line p-6 sm:p-10">
          <dl className="grid grid-cols-2 gap-4 rounded-xl border border-slate-100 bg-mist p-5 sm:grid-cols-4">
            {[
              ["Tracking #", result.shipment.tracking_number],
              ["Status", label(result.shipment.status)],
              ["Courier", result.shipment.courier_name],
              ["Destination", result.shipment.destination_city || "—"],
            ].map(([name, value]) => (
              <div key={name} className="min-w-0">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-slate2">
                  {name}
                </dt>
                <dd
                  className={`mt-1 break-words font-display text-base font-bold ${
                    name === "Status" ? "text-brand" : "text-navy"
                  }`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mb-6 mt-10 border-b border-slate-100 pb-4 font-display text-xl font-bold text-navy">
            Tracking History
          </h3>

          {result.events.length === 0 ? (
            <p className="text-sm text-slate2">No history is available yet.</p>
          ) : (
            <ol className="ml-3 space-y-8 border-l-2 border-brand/20 pl-6">
              {result.events.map((e, i) => {
                const latest = i === result.events.length - 1;
                const date = formatDate(e.created_at);
                return (
                  <li key={i} className="relative">
                    <span
                      className={`absolute -left-[33px] top-1 h-4 w-4 rounded-full ring-4 ring-white ${
                        latest ? "bg-ucsred" : "bg-slate-300"
                      }`}
                    />
                    <p className={`text-base font-bold ${latest ? "text-navy" : "text-slate2"}`}>
                      {label(e.status)}
                    </p>
                    {date && (
                      <p className="mt-1 text-sm font-medium text-slate-500">{date}</p>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}