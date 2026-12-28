import { Layers, Route, PackageSearch, Undo2, Banknote, BarChart3 } from "lucide-react";
import SectionHeading from "./SectionHeading";

const items = [
  { icon: Layers, t: "Managed Courier Aggregation", d: "We coordinate multiple courier providers through one centralized management framework, so you deal with one team instead of many." },
  { icon: Route, t: "Smart Courier Allocation", d: "Each shipment is matched with a suitable courier based on destination coverage, commercial rates and service performance." },
  { icon: PackageSearch, t: "Pickup and Shipment Monitoring", d: "We track shipment progress and follow up on operational exceptions." },
  { icon: Undo2, t: "Delivery and Returns Management", d: "Delivery follow-ups, resolution of unsuccessful deliveries and return-to-origin (RTO) monitoring." },
  { icon: Banknote, t: "COD and Freight Reconciliation", d: "Monitor collections, verify courier charges and keep accurate settlement records." },
  { icon: BarChart3, t: "Performance Analytics and MIS", d: "Reports on delivery success, returns, costs and courier performance, so decisions rest on data." },
];

export default function Services() {
  return (
    <section id="services" className="section bg-mist">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our services"
          title="More than courier booking. We manage the whole delivery lifecycle."
        >
          A centralized approach to managing your courier relationships, from the
          moment an order is ready to the moment the money is settled.
        </SectionHeading>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, t, d }) => (
            <article key={t} className="card card-hover">
              <span className="icon-tile">
                <Icon size={23} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2.5 leading-relaxed text-slate2">{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
