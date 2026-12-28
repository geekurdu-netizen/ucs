import { Building2, MessageSquare, Network, ShoppingBag, Store } from "lucide-react";
import SectionHeading from "./SectionHeading";

const who = [
  [Store, "Small and medium e-commerce businesses", "Professional delivery operations without building a logistics team."],
  [ShoppingBag, "Direct-to-consumer brands and online retailers", "Consistent delivery performance behind your brand."],
  [MessageSquare, "Social-commerce businesses and independent sellers", "Reliable shipping and clear cash settlement as you grow."],
  [Network, "Merchants managing multiple courier companies", "One point of contact and one set of records instead of many."],
  [Building2, "Enterprises", "Better oversight of outsourced delivery operations."],
] as const;

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="section">
      <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="self-center md:col-span-2 lg:col-span-1 lg:pr-6">
          <SectionHeading eyebrow="Who we serve" title="Built for merchants who ship every day.">
            Flexible, scalable and professionally managed delivery operations, for
            sellers at every stage.
          </SectionHeading>
        </div>
        {who.map(([Icon, t, d]) => (
          <article key={t} className="card card-hover">
            <Icon size={28} strokeWidth={1.6} className="text-brand" />
            <h3 className="mt-5 font-display text-lg font-bold leading-snug">{t}</h3>
            <p className="mt-2 leading-relaxed text-slate2">{d}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
