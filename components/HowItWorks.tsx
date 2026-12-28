"use client";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useDemo } from "./DemoModal";

const steps = [
  ["Merchant orders", "Your confirmed orders reach UCS."],
  ["Courier allocation", "Each parcel is matched to the best-suited courier."],
  ["Pickup", "Collection from your location is arranged and followed up."],
  ["Shipment monitoring", "Progress is tracked and exceptions are chased."],
  ["Delivery or return", "Delivered, re-attempted or returned to origin, with every step followed."],
  ["COD collection", "Cash collected by couriers is monitored against orders."],
  ["Reconciliation and reporting", "Collections and freight are verified and reported to you."],
];

export default function HowItWorks() {
  const { open } = useDemo();
  return (
    <section id="how-it-works" className="section">
      <div className="container-x">
        <SectionHeading center eyebrow="How it works" title="Every delivery, followed to the last link." />
        <ol className="mt-14 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t-2 border-line pt-6">
              <span className="font-display text-sm font-extrabold text-brand">
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate2">{d}</p>
            </li>
          ))}
          <li className="rounded-xl bg-navy p-6 text-white">
            <h3 className="font-display text-lg font-bold leading-snug">See it with your own orders</h3>
            <button
              type="button"
              onClick={() => open("Book A Demo")}
              className="btn btn-primary mt-5 !px-4 !py-2.5 !text-sm"
            >
              Book A Demo <ArrowRight size={15} />
            </button>
          </li>
        </ol>
      </div>
    </section>
  );
}
