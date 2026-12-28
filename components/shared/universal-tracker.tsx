"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

export function UniversalTracker({ role }: { role: "public" | "admin" }) {
  const searchParams = useSearchParams();
  const autoSearchedRef = useRef(false);

  const [query, setQuery] = useState("");
  const [result, setResult] = useState<any>(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookupShipment(rawValue: string) {
    const trimmed = rawValue.trim();
    setErr("");
    setResult(null);

    if (!trimmed) {
      setErr("Please enter a tracking or reference number.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `/api/track?number=${encodeURIComponent(trimmed)}`,
        { cache: "no-store" }
      );
      const json = await res.json().catch(() => null);

      if (!json || !json.ok) {
        setErr(
          json?.error ?? "Tracking not found. Please check the number."
        );
      } else {
        setResult(json.data);
      }
    } catch {
      setErr("Network error. Please try again.");
    } finally {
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
      searchParams.get("number")?.trim() ||
      searchParams.get("cn")?.trim() ||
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
        {err && (
          <p role="alert" className="mx-auto mt-4 max-w-2xl rounded-md bg-ucsred/10 px-3 py-2.5 text-sm font-semibold text-ucsred-dark">
            {err}
          </p>
        )}
      </div>

      {/* Results section */}
      {result && (
        <div className="border-t border-line p-6 sm:p-10">
          <div className="grid grid-cols-2 gap-4 rounded-xl border border-slate-100 bg-mist p-5 sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate2">
                Tracking #
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                {result.trackingNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate2">
                Courier
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                {result.courier}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate2">
                Status
              </p>
              <p className="mt-1 font-display text-base font-bold text-brand">
                {result.status}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate2">
                Last update
              </p>
              <p className="mt-1 font-display text-base font-bold text-navy">
                {result.lastUpdate}
              </p>
            </div>
          </div>

          <h3 className="mb-6 mt-10 border-b border-slate-100 pb-4 font-display text-xl font-bold text-navy">
            Tracking History
          </h3>

          <ol className="ml-3 space-y-8 border-l-2 border-brand/20 pl-6">
            {result.events.map((e: any, i: number) => (
              <li key={i} className="relative">
                <span
                  className={`absolute -left-[33px] top-1 h-4 w-4 rounded-full ring-4 ring-white ${
                    i === 0 ? "bg-ucsred" : "bg-slate-300"
                  }`}
                />
                <p
                  className={`text-base font-bold ${
                    i === 0 ? "text-navy" : "text-slate2"
                  }`}
                >
                  {e.status}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {e.timestamp} {e.location ? `— ${e.location}` : ""}
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}