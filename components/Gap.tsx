import { Clock, EyeOff, MessagesSquare, Gauge } from "lucide-react";
import SectionHeading from "./SectionHeading";

const pains = [
  [MessagesSquare, "Fragmented communication", "Every courier has its own contact, its own process and its own follow-up rhythm."],
  [Gauge, "Inconsistent service levels", "The same city can be a strong lane with one courier and a weak one with another."],
  [EyeOff, "Limited visibility", "Shipment status lives in separate portals, so exceptions are found late."],
  [Clock, "Irregular payment cycles", "COD and freight statements arrive on different schedules and rarely match."],
] as const;

export default function Gap() {
  return (
    <section className="section" aria-labelledby="gap-h">
      <div className="container-x">
        <SectionHeading
          id="gap-h"
          center
          eyebrow="The challenge"
          title="When one link in the chain breaks, the delivery breaks with it."
        >
          UniLink Courier Solutions brings these disconnected activities under one
          coordinated management framework, so logistics becomes easier to control
          and more transparent.
        </SectionHeading>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map(([Icon, t, d]) => (
            <div key={t} className="card border-t-4 !border-t-ucsred">
              <Icon size={26} strokeWidth={1.7} className="text-ucsred" />
              <h3 className="mt-5 font-display text-lg font-bold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate2">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
