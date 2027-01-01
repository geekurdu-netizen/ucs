import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "https://www.ucs.com.pk/privacy" },
};

const contact = (
  <>
    <a href={`mailto:${SITE.email}`} className="font-semibold text-brand underline">{SITE.email}</a> or WhatsApp{" "}
    {SITE.phoneDisplay}
  </>
);

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="1 January 2027"
      sections={[
        [
          "What this covers",
          <p key="a">
            This policy explains how {SITE.legalName} (“UCS”, “we”) handles information given to us through
            www.ucs.com.pk. Our merchant portal, U-Stack and Digital Studio have their own accounts, and information
            in them is also covered by the agreement under which you use them.
          </p>,
        ],
        [
          "What we collect",
          <ul key="b" className="list-disc space-y-2 pl-5">
            <li>
              When you send a demo, access or franchise enquiry: your name, phone number and anything else you enter,
              such as your city, business, monthly shipments and message.
            </li>
            <li>When you track a shipment: the reference or consignment number you enter.</li>
            <li>When you call, email or message us: your contact details and what you send.</li>
            <li>
              Like any website, our hosting service records technical details of each visit, such as IP address and
              browser.
            </li>
          </ul>,
        ],
        [
          "How we use it",
          <p key="c">
            To answer your enquiry, show you the status of a shipment, provide our services, keep our website secure
            and meet our legal duties. We do not sell your information.
          </p>,
        ],
        [
          "Who else handles it",
          <p key="d">
            We use service providers to run the website, including a hosting provider and a form delivery service
            (Web3Forms) that forwards enquiries to our inbox. To deliver or track a parcel, shipment details are shared
            with the courier carrying it. We disclose information to authorities when the law requires it. Some
            providers process information outside Pakistan.
          </p>,
        ],
        ["Cookies", <p key="e">This website does not use advertising or analytics cookies.</p>],
        [
          "How long we keep it",
          <p key="f">
            As long as needed to deal with your enquiry or provide our services, and to keep the records the law
            requires.
          </p>,
        ],
        [
          "Your choices",
          <p key="g">
            You can ask us what information we hold about you, and ask us to correct or delete it, by writing to{" "}
            {contact}.
          </p>,
        ],
        ["Changes", <p key="h">If this policy changes, we will publish the new version here with its date.</p>],
      ]}
    />
  );
}
