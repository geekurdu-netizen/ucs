"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { useDemo } from "./DemoModal";
import DashboardPreview from "./DashboardPreview";

const highlights = [
  "Multiple couriers, one team",
  "COD reconciliation",
  "Returns (RTO) follow-up",
];

export default function Hero() {
  const { open } = useDemo();

  return (
    <section className="hero-bg relative overflow-hidden text-white">
      <div className="grid-lines absolute inset-0" aria-hidden />
      <div className="container-x relative grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1fr_1.05fr] lg:pb-24 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow !text-white/70">Courier aggregation in Pakistan</p>
          <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.08] tracking-tight sm:text-[3.5rem]">
            One management layer for every courier you use.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            UniLink Courier Solutions connects merchants and courier partners
            through one coordinated framework. We allocate each shipment, follow
            it to the last link, handle exceptions and returns, and reconcile
            every COD rupee.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => open("Book A Demo")} className="btn btn-primary">
              Book A Demo <ArrowRight size={17} />
            </button>
            <a href="#services" className="btn btn-ghost">
              Explore Services
            </a>
          </div>

          {/* Plain GET form: /track reads ?number= and searches on load */}
          <form action="/track" method="get" className="mt-10 max-w-xl">
            <label htmlFor="hero-track" className="text-sm font-semibold text-white/80">
              Track a shipment
            </label>
            <div className="mt-2 flex gap-2 rounded-lg bg-white p-1.5">
              <input
                id="hero-track"
                name="number"
                required
                maxLength={100}
                placeholder="Reference or CN number"
                className="min-w-0 flex-1 rounded-md px-3 text-[15px] text-navy outline-none focus:ring-2 focus:ring-brand/40"
              />
              <button className="btn btn-navy !px-5 !py-3">
                <Search size={17} /> Track
              </button>
            </div>
          </form>
        </motion.div>

        <motion.div
          className="text-navy"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <DashboardPreview />
        </motion.div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-sm text-white/70">
          {highlights.map((h) => (
            <span key={h} className="inline-flex items-center gap-2.5 font-semibold">
              <i className="h-1.5 w-1.5 rounded-full bg-ucsred" />
              {h}
            </span>
          ))}
          <Link href="/express-hub" className="inline-flex items-center gap-1.5 font-semibold text-white hover:underline">
            Express Hub Franchise <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
