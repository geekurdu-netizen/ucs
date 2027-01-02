import { FileSpreadsheet, Plug, ShoppingBag, Store } from "lucide-react";
import { SITE } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const ways = [
  [ShoppingBag, "Shopify", "Orders from your store come in for booking."],
  [Store, "WooCommerce", "The same for a WordPress shop."],
  [FileSpreadsheet, "CSV upload", "Selling on Instagram, Facebook or by phone? Upload a sheet."],
  [Plug, "Order API", "Send orders from your own website."],
] as const;

export default function Connect() {
  return (
    <section id="connect" className="section">
      <div className="container-x">
        <SectionHeading center eyebrow="Connect your orders" title="Orders from wherever you sell.">
          Through U-Stack, our platform for sellers, now in early access.
        </SectionHeading>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map(([Icon, name, text]) => (
            <li key={name} className="card">
              <span className="icon-tile">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold">{name}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate2">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <a href={SITE.ustackUrl} className="btn btn-outline">Explore U-Stack</a>
        </p>
      </div>
    </section>
  );
}
