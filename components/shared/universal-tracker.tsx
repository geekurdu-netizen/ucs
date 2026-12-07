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
      className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-panel"
    >
      {/* Header section of the tracker */}
      <div className="bg-navy px-6 py-10 text-center sm:px-12">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Track Your Shipment
        </h1>
        <p className="mt-2 text-sm text-white/75">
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
            className="flex-1 rounded-lg border-0 px-4 py-3.5 text-navy outline-none ring-2 ring-transparent transition focus:ring-ucsred"
          />
          <button
            disabled={loading || !query.trim()}
            className="rounded-lg bg-ucsred px-8 py-3.5 font-semibold text-white shadow-lg shadow-ucsred/25 transition hover:bg-ucsred-dark disabled:opacity-60"
          >
            {loading ? "Tracking..." : "Track Shipment"}
          </button>
        </form>
        {err && (
          <p className="mt-4 rounded-lg bg-white/10 py-2 text-sm font-semibold text-ucsred">
            {err}
          </p>
        )}
      </div>

      {/* Results section */}
      {result && (
        <div className="p-6 sm:p-10">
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