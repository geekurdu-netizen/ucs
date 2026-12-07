import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { DemoProvider } from "@/components/DemoModal";
import SeoJsonLd from "@/components/SeoJsonLd";

const BASE_URL = "https://www.ucs.com.pk";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${SITE.name} (${SITE.short}) | ${SITE.tagline}`,
    template: `%s | ${SITE.name} (${SITE.short})`,
  },
  description:
    "Unilink Courier Solutions is a managed courier aggregation and e-commerce logistics company in Pakistan. One coordinated framework for courier allocation, shipment monitoring, returns and COD reconciliation.",
  keywords: [
    "Unilink Courier Solutions",
    "UCS courier Pakistan",
    "courier aggregation Pakistan",
    "e-commerce logistics Pakistan",
    "COD reconciliation",
    "returns management",
    "shipment tracking Pakistan",
    "Express Hub franchise Pakistan",
  ],
  alternates: {
    canonical: `${BASE_URL}/`,
  },
  openGraph: {
    title: `${SITE.name} (${SITE.short}) | ${SITE.tagline}`,
    description:
      "Managed courier aggregation, live shipment monitoring, returns handling, and COD reconciliation for e-commerce merchants across Pakistan.",
    url: `${BASE_URL}/`,
    siteName: SITE.name,
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/logo.svg",
        alt: `${SITE.name} (${SITE.short}) Logo`,
      },
    ],
  },
  twitter: {
    card: "summary",
    title: `${SITE.name} (${SITE.short}) | ${SITE.tagline}`,
    description:
      "Managed courier aggregation, shipment tracking, returns, and COD reconciliation across Pakistan.",
    images: ["/logo.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/ucs%20favicon.png", type: "image/png" }],
    shortcut: ["/ucs%20favicon.png"],
    apple: [{ url: "/ucs%20favicon.png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SeoJsonLd />
        <DemoProvider>{children}</DemoProvider>
      </body>
    </html>
  );
}