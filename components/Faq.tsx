import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";
import SectionHeading from "./SectionHeading";

// Only what is true today. Add payment days and return charges once they are published terms.
const questions = [
  ["What does UCS do?", "We manage courier deliveries for you. We choose a suitable courier for each parcel, follow it, chase failed deliveries and returns, and reconcile your cash on delivery."],
  ["How is this different from booking with a courier yourself?", "You deal with one team instead of several companies. Bookings, follow-ups and cash on delivery records are kept together, whichever courier carries the parcel."],
  ["How much does it cost?", "Rates are agreed for each merchant and depend on your volumes, destinations and parcel profile. Contact us and we will quote in PKR."],
  ["I sell on Instagram or Facebook and have no website. Can I use it?", "Yes. You can book parcels without a website, one at a time or by uploading a sheet."],
  ["What happens when a delivery fails?", "We follow it up, arrange another attempt where possible, and monitor the parcel if it is returned to you."],
  ["Where can I track a parcel?", "On our Track Shipment page, with your reference or consignment number."],
  ["How do I get started?", `Book a demo or call ${SITE.phoneDisplay}. Our commercial team contacts you about your requirements.`],
] as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export default function Faq() {
  return (
    <section id="faq" className="section bg-mist">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container-x">
        <SectionHeading center eyebrow="Questions" title="What merchants ask us." />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {questions.map(([q, a]) => (
            <details key={q} className="group rounded-xl border border-line bg-white px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown size={18} aria-hidden className="shrink-0 text-brand transition group-open:rotate-180" />
              </summary>
              <p className="pb-5 leading-relaxed text-slate2">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
