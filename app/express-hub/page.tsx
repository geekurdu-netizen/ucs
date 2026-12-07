import type { Metadata } from "next";
import ExpressHubClient from "@/components/ExpressHubClient";

export const metadata: Metadata = {
  title: "Express Hub Franchise in Pakistan",
  description:
    "Launch a UCS Express Hub in your city or pickup zone in Pakistan. Tap into multi-courier routing, live tracking, returns support, and COD reconciliation.",
  alternates: {
    canonical: "https://www.ucs.com.pk/express-hub",
  },
  openGraph: {
    title: "Express Hub Franchise in Pakistan | Unilink Courier Solutions (UCS)",
    description:
      "Operate a local parcel & pickup hub powered by UCS multi-courier coordination, tracking, returns, and COD reconciliation across Pakistan.",
    url: "https://www.ucs.com.pk/express-hub",
    type: "website",
  },
};

export default function ExpressHubPage() {
  return <ExpressHubClient />;
}