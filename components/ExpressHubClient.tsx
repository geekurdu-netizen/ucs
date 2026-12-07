"use client";
import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  TrendingUp,
  ShieldCheck,
  Zap,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  Building2,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useDemo } from "@/components/DemoModal";

const TIERS = [
  {
    name: "Pickup & Territory Partner",
    tag: "Lean Entry",
    summary: "Ideal for local operators & account connectors capturing neighborhood merchant pickups.",
    perks: [
      "Protected local pickup micro-zone",
      "Recurring per-parcel volume share on picked orders",
      "UCS portal access for real-time pickup & status visibility",
      "Fast merchant onboarding & rate-card support",
    ],
  },
  {
    name: "City / Cluster Express Hub",
    tag: "Most Popular",
    featured: true,
    summary: "Built for operators running a dedicated local hub, consolidation point, and merchant desk.",
    perks: [
      "Priority zone exclusivity & local hub branding",
      "Higher per-shipment handling & pickup economics",
      "Multi-courier handover flow, exception follow-up & RTO support",
      "Dedicated commercial & reconciliation backing from UCS",
    ],
  },
  {
    name: "Regional Master Hub",
    tag: "Scale Operator",
    summary: "For established logistics or business operators scaling multi-zone volume and sub-hubs.",
    perks: [
      "Multi-territory coverage & sub-partner override potential",
      "High-volume merchant & enterprise account support",
      "Custom SLA & operational review cadence",
      "Direct line to partnerships leadership (+923214517420)",
    ],
  },
];

const PITCH_GEMS = [
  {
    title: "Pitch 'Fewer Lost Sales', Not Just Cheaper Rates",
    body: "Merchants bleed margin on failed deliveries, slow RTO returns, and scattered courier sheets. Show them one unified layer with live tracking and COD clarity.",
  },
  {
    title: "Lead With Cash-Flow Speed",
    body: "E-commerce sellers live and die by COD turnaround and reconciliation accuracy. Positioning UCS as a trust & control upgrade closes faster than price haggling.",
  },
  {
    title: "Lock Anchor Sellers First",
    body: "Onboard 3–5 consistent daily shippers (15–50+ parcels/day) in your zone early so your daily pickup run-rate starts strong before expanding to long-tail sellers.",
  },
  {
    title: "Turn Exceptions Into Loyalty",
    body: "Proactively flagging undelivered/RTO cases and resolving them fast makes merchants stick—creating compounding recurring volume instead of one-off trials.",
  },
];

export default function ExpressHubClient() {
  const { open } = useDemo();
  const [dailyParcels, setDailyParcels] = useState(400);
  const [marginPerParcel, setMarginPerParcel] = useState(45);
  const [monthlyOpex, setMonthlyOpex] = useState(110000);
  const [setupCapex, setSetupCapex] = useState(350000);

  const workingDays = 27;
  const monthlyParcels = dailyParcels * workingDays;
  const grossMonthlyEarnings = monthlyParcels * marginPerParcel;
  const netMonthlyProfit = grossMonthlyEarnings - monthlyOpex;
  const paybackMonths =
    netMonthlyProfit > 0 ? (setupCapex / netMonthlyProfit).toFixed(1) : "—";

  return (
    <div className="min-h-screen bg-white text-navy">
      <Header />

      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-mist/80 to-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-ucsred/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-ucsred">
              <Zap size={14} /> UCS Express Hub Franchise Program
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
              Build a high-repeat parcel hub on UCS rails—without building the tech.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate2 sm:text-lg">
              Turn local e-commerce shipping demand into a structured, scalable{" "}
              <strong className="text-navy">UCS Express Hub</strong>. You focus on
              local execution, merchant relationships, and territory volume while UCS
              powers multi-courier coordination, tracking, returns, and COD
              reconciliation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => open("Express Hub")}
                className="inline-flex items-center gap-2 rounded-lg bg-ucsred px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-ucsred-dark"
              >
                Apply for an Express Hub <ArrowRight size={17} />
              </button>
              <a
                href="https://wa.me/923214517420?text=Assalam-o-Alaikum%2C%20I%20want%20details%20about%20the%20UCS%20Express%20Hub%20franchise."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-[15px] font-semibold text-navy transition hover:bg-mist"
              >
                <MessageCircle size={17} className="text-emerald-600" /> WhatsApp
                +923214517420
              </a>
              <Link
                href="/track"
                className="px-2 py-2 text-sm font-semibold text-brand hover:underline"
              >
                Live Shipment Tracking →
              </Link>
            </div>
          </div>

          {/* Direct Franchise Desk Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-panel">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-brand">
              <MapPin size={16} /> Territory & Franchise Desk
            </div>
            <h2 className="mt-2 font-display text-xl font-bold text-navy">
              Lock Your City or Pickup Zone
            </h2>
            <p className="mt-2 text-sm text-slate2">
              Territories are allocated by readiness and local merchant volume.
              All franchise inquiries route directly to{" "}
              <strong className="text-navy">info@ucs.com.pk</strong> or{" "}
              <strong className="text-navy">+923214517420</strong>.
            </p>
            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
              <a
                href="tel:+923214517420"
                className="flex items-center justify-between rounded-lg bg-mist px-4 py-2.5 font-semibold text-navy transition hover:bg-brand-soft"
              >
                <span className="inline-flex items-center gap-2">
                  <PhoneCall size={15} className="text-brand" /> Direct Line
                </span>
                <span>+923214517420</span>
              </a>
              <a
                href="mailto:info@ucs.com.pk"
                className="flex items-center justify-between rounded-lg bg-mist px-4 py-2.5 font-semibold text-navy transition hover:bg-brand-soft"
              >
                <span>Official Email</span>
                <span className="text-brand">info@ucs.com.pk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">
            Partnership Models
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Three Express Hub models built for different capital & scale levels
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-7 ${
                t.featured
                  ? "border-ucsred bg-navy text-white shadow-panel"
                  : "border-slate-200 bg-white text-navy"
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                    t.featured
                      ? "bg-ucsred text-white"
                      : "bg-mist text-brand"
                  }`}
                >
                  {t.tag}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold">
                  {t.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    t.featured ? "text-white/75" : "text-slate2"
                  }`}
                >
                  {t.summary}
                </p>

                <ul className="mt-6 space-y-3 text-sm">
                  {t.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={17}
                        className={`mt-0.5 shrink-0 ${
                          t.featured ? "text-emerald-400" : "text-brand"
                        }`}
                      />
                      <span className={t.featured ? "text-white/90" : "text-navy/85"}>
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => open("Express Hub")}
                className={`mt-8 w-full rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  t.featured
                    ? "bg-ucsred text-white hover:bg-ucsred-dark"
                    : "bg-navy text-white hover:bg-brand"
                }`}
              >
                Inquire About {t.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive ROI & Break-Even Estimator */}
      <section className="border-y border-slate-200/80 bg-mist/60 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
              <TrendingUp size={16} /> Interactive Unit Economics Estimator
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
              Model Your Hub Monthly Net & Payback
            </h2>
            <p className="mt-1.5 text-sm text-slate2">
              Adjust assumptions below (27 working days/month) to test scenarios
              before speaking with our partnerships team.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <div className="flex justify-between text-sm font-semibold">
                  <span>Daily Shipments Handled</span>
                  <span className="text-brand">{dailyParcels.toLocaleString()} / day</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={2500}
                  step={50}
                  value={dailyParcels}
                  onChange={(e) => setDailyParcels(Number(e.target.value))}
                  className="mt-2 w-full accent-ucsred"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold">
                  <span>Estimated Hub Margin per Parcel (PKR)</span>
                  <span className="text-brand">PKR {marginPerParcel}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={120}
                  step={5}
                  value={marginPerParcel}
                  onChange={(e) => setMarginPerParcel(Number(e.target.value))}
                  className="mt-2 w-full accent-ucsred"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Monthly Hub OpEx (PKR)
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={monthlyOpex}
                    onChange={(e) => setMonthlyOpex(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-base font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Initial Setup / CapEx (PKR)
                  <input
                    type="number"
                    min={0}
                    step={10000}
                    value={setupCapex}
                    onChange={(e) => setSetupCapex(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-base font-normal"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-navy p-6 text-white shadow-panel sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Building2 size={15} /> Illustrative Projection
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Monthly Parcels (27d)</span>
                  <span className="font-display text-xl font-bold">
                    {monthlyParcels.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Gross Hub Earnings</span>
                  <span className="font-display text-xl font-bold text-emerald-300">
                    PKR {grossMonthlyEarnings.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">Est. Net Monthly Profit</span>
                  <span
                    className={`font-display text-2xl font-extrabold ${
                      netMonthlyProfit >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    PKR {netMonthlyProfit.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-white/70">Est. CapEx Payback</span>
                  <span className="font-display text-xl font-bold">
                    {paybackMonths === "—" ? "Adjust volume/margin" : `${paybackMonths} months`}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-4 text-xs text-white/55">
                Illustrative simulation only. Final revenue share, territory scope,
                and commercial terms are finalized with UCS partnerships.
              </p>
              <button
                type="button"
                onClick={() => open("Express Hub")}
                className="w-full rounded-lg bg-ucsred px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-ucsred-dark"
              >
                Request Custom Zone Proposal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Marketing & Growth Gems for Franchisees */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
              <ShieldCheck size={15} /> Partner Growth Playbook
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              How top Express Hub operators win merchants fast
            </h2>
          </div>
          <a
            href="mailto:info@ucs.com.pk?subject=UCS%20Express%20Hub%20Partner%20Kit"
            className="text-sm font-semibold text-brand hover:underline"
          >
            Ask info@ucs.com.pk for the full partner deck →
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {PITCH_GEMS.map((g, idx) => (
            <div
              key={g.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 text-xs font-extrabold text-brand">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-navy">
                {g.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate2">
                {g.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}