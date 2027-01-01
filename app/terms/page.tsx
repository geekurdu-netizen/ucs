import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  alternates: { canonical: "https://www.ucs.com.pk/terms" },
};

export default function Page() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="1 January 2027"
      sections={[
        [
          "About these terms",
          <p key="a">
            This website is run by {SITE.legalName} (“UCS”). By using it you accept these terms. They cover the website
            only.
          </p>,
        ],
        [
          "Our services",
          <p key="b">
            Courier, cash on delivery, franchise and software services are provided under a separate agreement with
            each merchant or partner, which sets out charges, payments, claims and responsibilities. Where that
            agreement differs from this website, the agreement applies. Sending an enquiry does not create an
            agreement.
          </p>,
        ],
        [
          "Shipment tracking",
          <p key="c">
            Tracking information comes from our systems and from courier partners. It may be delayed or incomplete, and
            is not a guarantee of delivery or of a delivery time.
          </p>,
        ],
        [
          "Fair use",
          <p key="d">
            Do not misuse the website: for example by trying to break its security, collecting data from it
            automatically in bulk, or submitting false enquiries or other people’s details without permission.
          </p>,
        ],
        [
          "Names and content",
          <p key="e">
            The UCS name, logo and website content belong to {SITE.legalName} Other courier and company names belong to
            their owners.
          </p>,
        ],
        [
          "Information on this website",
          <p key="f">
            We try to keep it accurate, but it may change without notice. Dashboard figures marked as illustrative are
            examples, not results.
          </p>,
        ],
        [
          "Law and contact",
          <p key="g">
            These terms are governed by the laws of Pakistan. Questions can be sent to{" "}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-brand underline">{SITE.email}</a>. See also
            our <Link href="/privacy" className="font-semibold text-brand underline">Privacy Policy</Link>.
          </p>,
        ],
      ]}
    />
  );
}
