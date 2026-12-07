export default function SeoJsonLd() {
  const baseUrl = "https://www.ucs.com.pk";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Unilink Courier Solutions",
    alternateName: [
      "UCS",
      "UniLink Courier Solutions",
      "UCS Courier Pakistan",
    ],
    url: baseUrl,
    logo: `${baseUrl}/logo.svg`,
    email: "info@ucs.com.pk",
    telephone: "+923158022220",
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    sameAs: [
      "https://www.facebook.com/ucspak/",
      "https://www.linkedin.com/company/unilinkcs/",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+923158022220",
        contactType: "customer service",
        areaServed: "PK",
        availableLanguage: ["en", "ur"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+923214517420",
        email: "info@ucs.com.pk",
        contactType: "sales",
        areaServed: "PK",
        availableLanguage: ["en", "ur"],
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Courier Aggregation, Cash on Delivery (COD) & Multi-Courier Tracking in Pakistan",
    provider: {
      "@type": "Organization",
      name: "Unilink Courier Solutions",
      url: baseUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    serviceType: [
      "Courier Company in Pakistan",
      "Courier Aggregation",
      "Cash on Delivery (COD)",
      "COD Reconciliation",
      "Multi-Courier Shipment Tracking",
      "TCS, PostEx, CallCourier & Leopards Coordination",
      "Returns Management",
      "Express Hub Franchise",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Unilink Courier Solutions (UCS)",
    url: baseUrl,
    inLanguage: "en-PK",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}