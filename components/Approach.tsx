import SectionHeading from "./SectionHeading";

const principles = [
  ["Connectivity", "Bringing merchants and courier partners together through coordinated processes."],
  ["Visibility", "Better access to shipment information and operational performance data."],
  ["Accountability", "Clear service expectations, escalation procedures and performance monitoring."],
  ["Efficiency", "Controlling logistics costs and reducing administrative complexity."],
  ["Continuous Improvement", "Using operational insights to find gaps, resolve bottlenecks and improve outcomes."],
];

export default function Approach() {
  return (
    <section className="section hero-bg text-white">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="Our approach"
          title="Logistics is about every participant, process and decision working together."
        />
        <div className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
          {principles.map(([t, d]) => (
            <div key={t} className="border-t border-white/20 pt-6">
              <span className="-mt-[26px] mb-6 block h-[3px] w-10 bg-ucsred" />
              <h3 className="font-display text-lg font-bold">{t}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
