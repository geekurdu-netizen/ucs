"use client";
import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { useDemo } from "./DemoModal";

export default function FinalCTA() {
  const { open } = useDemo();
  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div className="container-x relative py-20 text-center lg:py-24">
        <h2 className="h-section mx-auto max-w-3xl sm:!text-5xl">
          Ready to bridge the gaps in your logistics network?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
          Unify your courier operations, make better delivery decisions and keep
          full control of your COD.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => open("Book A Demo")} className="btn btn-primary">
            Book A Demo
          </button>
          <a href={`tel:${SITE.phoneTel}`} className="btn btn-ghost">
            <Phone size={18} /> Call {SITE.phoneDisplay}
          </a>
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <MessageCircle size={18} /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
