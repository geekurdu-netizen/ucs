import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UniversalTracker } from "@/components/shared/universal-tracker";

export const metadata: Metadata = {
  title:
    "Track Shipment — TCS, PostEx, CallCourier, Leopards & UCS Tracking Pakistan",
  description:
    "Track parcels and Cash on Delivery (COD) orders across Pakistan. Unified shipment tracking for Unilink Courier Solutions (UCS), TCS, PostEx, CallCourier, Leopards, and M&P.",
  keywords: [
    "UCS tracking",
    "TCS tracking",
    "PostEx tracking",
    "CallCourier tracking",
    "Leopards courier tracking",
    "M&P tracking",
    "courier company in Pakistan",
    "cash on delivery tracking Pakistan",
    "parcel tracking Pakistan",
  ],
  alternates: {
    canonical: "https://www.ucs.com.pk/track",
  },
  openGraph: {
    title: "Multi-Courier & COD Tracking in Pakistan | UCS",
    description:
      "Check shipment status, delivery progress, and COD order movement across UCS, TCS, PostEx, CallCourier, and other Pakistani courier networks.",
    url: "https://www.ucs.com.pk/track",
    type: "website",
  },
};

const COURIERS = [
  {
    name: "UCS (Unilink Courier Solutions)",
    focus: "Managed Multi-Courier & Express Hub Network",
    desc: "Track shipments booked through UCS across Pakistan with unified status visibility, exception alerts, and COD reconciliation.",
  },
  {
    name: "TCS Tracking",
    focus: "Nationwide Express & E-Commerce Parcel",
    desc: "Monitor intercity and local TCS consignment movement alongside COD fulfillment workflows for online stores in Pakistan.",
  },
  {
    name: "PostEx Tracking",
    focus: "E-Commerce Delivery & Cash on Delivery (COD)",
    desc: "Follow PostEx parcel dispatch, delivery attempts, and COD order lifecycle updates within a single logistics view.",
  },
  {
    name: "CallCourier Tracking",
    focus: "Pan-Pakistan Parcel & COD Distribution",
    desc: "Keep tabs on CallCourier shipments across major cities and towns without juggling separate spreadsheets.",
  },
  {
    name: "Leopards Courier Tracking",
    focus: "Domestic Express, Fly & COD Shipments",
    desc: "Track Leopards consignment milestones from pickup and hub sorting to doorstep delivery or return-to-origin (RTO).",
  },
  {
    name: "M&P & Partner Couriers",
    focus: "Multi-Carrier Allocation & Returns",
    desc: "Route orders dynamically across top courier companies in Pakistan while maintaining one consistent tracking experience.",
  },
];

export default function PublicTrackingPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-[80vh] overflow-hidden bg-mist pb-20 pt-10">
        <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Suspense
            fallback={
              <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm font-medium text-navy shadow-sm">
                Loading shipment tracker...
              </div>
            }
          >
            <UniversalTracker role="public" />
          </Suspense>

          {/* Multi-Courier & COD Tracking SEO & Info Section */}
          <section
            aria-labelledby="multi-courier-heading"
            className="mx-auto mt-14 max-w-6xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
          >
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">
                Multi-Courier & Cash on Delivery (COD) Visibility
              </p>
              <h2
                id="multi-courier-heading"
                className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl"
              >
                One Tracking Hub for Leading Courier Companies in Pakistan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate2 sm:text-base">
                Whether you run a D2C store, manage social commerce orders, or
                check a customer parcel,{" "}
                <strong className="text-navy">
                  Unilink Courier Solutions (UCS)
                </strong>{" "}
                brings multi-courier coordination,{" "}
                <strong className="text-navy">Cash on Delivery (COD)</strong>{" "}
                tracking, returns handling, and consignment lookup together in
                one place across Pakistan.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {COURIERS.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl border border-slate-200/90 bg-mist/50 p-5"
                >
                  <h3 className="font-display text-lg font-bold text-navy">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-brand">
                    {c.focus}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate2">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6 text-sm">
              <p className="text-slate2">
                Looking for multi-courier rate allocation, COD reconciliation, or
                an Express Hub franchise?
              </p>
              <div className="flex flex-wrap items-center gap-4 font-semibold">
                <Link href="/#services" className="text-brand hover:underline">
                  Explore COD & Courier Services →
                </Link>
                <Link
                  href="/express-hub"
                  className="text-ucsred hover:underline"
                >
                  Express Hub Franchise →
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}