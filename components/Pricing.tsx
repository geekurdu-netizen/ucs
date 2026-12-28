"use client";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { useDemo } from "./DemoModal";
import SectionHeading from "./SectionHeading";

export default function Pricing() {
  const { open } = useDemo();
  return (
    <section id="pricing" className="bg-brand-soft py-16">
      <div className="container-x flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <SectionHeading eyebrow="Pricing" title="Rates built around your shipments.">
          Pricing is agreed per merchant and depends on your volumes, destinations
          and parcel profile. Contact us for rates and we will quote in PKR.
        </SectionHeading>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => open("Book A Demo")} className="btn btn-navy">
            Contact us for rates
          </button>
          <a href={`tel:${SITE.phoneTel}`} className="btn btn-outline">
            <Phone size={17} /> {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
