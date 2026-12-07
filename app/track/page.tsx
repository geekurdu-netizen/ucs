import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UniversalTracker } from "@/components/shared/universal-tracker";

export const metadata: Metadata = {
  title: "Track Shipment",
  description:
    "Track your parcel or consignment number in real time with Unilink Courier Solutions (UCS) across Pakistan.",
  alternates: {
    canonical: "https://www.ucs.com.pk/track",
  },
  openGraph: {
    title: "Track Shipment | Unilink Courier Solutions (UCS)",
    description:
      "Check live shipment status and courier updates by consignment or reference number on UCS.",
    url: "https://www.ucs.com.pk/track",
    type: "website",
  },
};

export default function PublicTrackingPage() {
  return (
    <>
      <Header />
      <main className="relative min-h-[80vh] overflow-hidden bg-mist pb-20 pt-10">
        {/* Optional: Adds the cool background grid from your Hero section */}
        <div className="grid-bg absolute inset-0 opacity-50" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <UniversalTracker role="public" />
        </div>
      </main>
      <Footer />
    </>
  );
}