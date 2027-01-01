import { Eye, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";

const cards = [
  [Target, "Our mission", "To bridge the gaps between e-commerce businesses and courier networks through integrated logistics management, operational transparency and performance-driven delivery solutions."],
  [Eye, "Our vision", "To become a trusted logistics management partner for e-commerce businesses, creating a more connected, efficient and accountable delivery ecosystem."],
] as const;

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="About UCS" title="Bridging all the links to form a seamless logistics chain." />
          <p className="lead mt-5">
            At UniLink Courier Solutions (UCS), we believe logistics works best
            when every link in the delivery chain is connected, coordinated and
            working toward a common goal. We are building a managed courier
            aggregation and e-commerce logistics management company that brings
            merchants and multiple courier providers together through a
            centralized management framework.
          </p>
          <p className="lead mt-4">
            Our focus is not simply on securing competitive courier rates. It is
            on helping merchants improve the overall economics of successful
            deliveries through better coordination, informed decisions and
            consistent performance management.
          </p>
        </div>
        <div className="space-y-5">
          {cards.map(([Icon, t, d]) => (
            <div key={t} className="card flex gap-5 bg-mist sm:!p-9">
              <span className="icon-tile !bg-navy !text-white">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">{t}</h3>
                <p className="mt-2.5 leading-relaxed text-slate2">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
