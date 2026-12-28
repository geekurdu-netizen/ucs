import { Banknote, Layers, PackageSearch, Route } from "lucide-react";

const items = [
  [Layers, "One partner", "Deal with one team instead of many courier companies."],
  [Route, "Smart allocation", "Each parcel matched to a suitable courier."],
  [PackageSearch, "Full visibility", "Shipments tracked and exceptions followed up."],
  [Banknote, "COD control", "Collections and freight verified and reported."],
] as const;

export default function Benefits() {
  return (
    <section aria-label="Why UCS" className="border-b border-line bg-white">
      <div className="container-x grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map(([Icon, t, d]) => (
          <div key={t} className="flex gap-4 py-8 sm:px-4 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <span className="icon-tile">
              <Icon size={22} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className="font-display text-base font-bold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate2">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
