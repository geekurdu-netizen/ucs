"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { useDemo } from "./DemoModal";
import SectionHeading from "./SectionHeading";

export default function FranchiseBanner() {
  const { open } = useDemo();
  return (
    <section aria-label="UCS Express Hub Franchise" className="section">
      <div className="container-x">
        <div className="card flex flex-col gap-8 border-l-4 !border-l-ucsred shadow-lift sm:!p-10 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading eyebrow="Express Hub Franchise" title="Operate a UCS Express Hub in your city or pickup zone">
            Tap into UCS multi-courier routing, live tracking, and COD
            reconciliation—or model hub margins and apply directly via{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-navy hover:underline">{SITE.email}</a>{" "}
            or{" "}
            <a href={`tel:${SITE.franchisePhone}`} className="whitespace-nowrap font-semibold text-navy hover:underline">{SITE.franchisePhoneDisplay}</a>.
          </SectionHeading>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <button type="button" onClick={() => open("Express Hub")} className="btn btn-primary">
              Apply for Express Hub
            </button>
            <Link href="/express-hub" className="btn btn-outline">
              Explore Franchise Page <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
