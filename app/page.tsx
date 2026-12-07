"use client";
import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Gap from "@/components/Gap";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Finance from "@/components/Finance";
import Approach from "@/components/Approach";
import WhoWeServe from "@/components/WhoWeServe";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { useDemo } from "@/components/DemoModal";

export default function Home() {
  const { open } = useDemo();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gap />
        <Services />
        <HowItWorks />
        <Finance />
        <Approach />
        <WhoWeServe />
        <Pricing />
        <About />

        <section
          aria-label="UCS Express Hub Franchise"
          className="border-t border-slate-200/80 bg-mist/80 py-12"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ucsred/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ucsred">
                <Zap size={13} /> Express Hub Franchise
              </span>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-navy sm:text-3xl">
                Operate a UCS Express Hub in your city or pickup zone
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate2 sm:text-base">
                Tap into UCS multi-courier routing, live tracking, and COD
                reconciliation—or model hub margins and apply directly via{" "}
                <strong className="font-semibold text-navy">info@ucs.com.pk</strong>{" "}
                or{" "}
                <strong className="font-semibold text-navy">+923214517420</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => open("Express Hub")}
                className="rounded-lg bg-ucsred px-5 py-3 text-sm font-semibold text-white transition hover:bg-ucsred-dark"
              >
                Apply for Express Hub
              </button>
              <Link
                href="/express-hub"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-50"
              >
                Explore Franchise Page <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}