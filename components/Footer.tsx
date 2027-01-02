import Link from "next/link";
import Logo from "./Logo";
import { SITE } from "@/lib/site";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const cols = [
  [
    "Services",
    [
      ["Courier Aggregation", "/#services"],
      ["Courier Allocation", "/#services"],
      ["Shipment Monitoring", "/#services"],
      ["Returns Management", "/#services"],
      ["COD Reconciliation", "/#services"],
      ["Analytics and MIS", "/#services"],
    ],
  ],
  [
    "Partnerships",
    [
      ["Express Hub Franchise", "/express-hub"],
      ["Merchant Portal", "https://app.ucs.com.pk"],
      ["U-Stack for Sellers", "https://ustack.ucs.com.pk"],
      ["Digital Studio", "https://studio.ucs.com.pk"],
      ["D2C Brands", "/#who-we-serve"],
      ["Social Sellers", "/#who-we-serve"],
      ["Enterprises", "/#who-we-serve"],
    ],
  ],
  [
    "Company",
    [
      ["About", "/#about"],
      ["How It Works", "/#how-it-works"],
      ["Pricing", "/#pricing"],
      ["Questions", "/#faq"],
      ["Express Hub Playbook", "/express-hub"],
    ],
  ],
] as const;

export default function Footer() {
  const contact = "inline-flex items-center gap-2.5 transition hover:text-white";
  return (
    <footer className="border-t border-white/10 bg-[#010F27] text-white">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.35fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light href="/" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            A managed courier aggregation and e-commerce logistics company
            serving merchants and Express Hub partners across Pakistan.
          </p>
        </div>
        {cols.map(([h, links]) => (
          <div key={h}>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em]">{h}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {links.map(([l, href]) => (
                <li key={l}>
                  {href.startsWith("http") ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                      {l}
                    </a>
                  ) : (
                    <Link href={href} className="transition hover:text-white">
                      {l}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.16em]">Contact &amp; Hubs</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/65">
            <li>
              <a href={`tel:${SITE.phoneTel}`} className={contact}>
                <Phone size={15} className="shrink-0" /> {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className={contact}>
                <MessageCircle size={15} className="shrink-0" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.franchisePhone}`} className={contact}>
                <Phone size={15} className="shrink-0" /> <span>Express Hub Desk: <span className="whitespace-nowrap">{SITE.franchisePhoneDisplay}</span></span>
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${SITE.franchiseWhatsapp}`} target="_blank" rel="noopener noreferrer" className={contact}>
                <MessageCircle size={15} className="shrink-0" /> WhatsApp Franchise Desk
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`${contact} break-all`}>
                <Mail size={15} className="shrink-0" /> {SITE.email}
              </a>
            </li>
            <li className="flex gap-2.5">
              <MapPin size={15} className="mt-0.5 shrink-0" /> {SITE.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-6 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {SITE.legalName} {SITE.tagline}.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
