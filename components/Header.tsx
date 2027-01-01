"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Boxes, Mail, Menu, PackageSearch, Phone, UserRound, X } from "lucide-react";
import Logo from "./Logo";
import { NAV, SITE } from "@/lib/site";
import { useDemo } from "./DemoModal";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { open } = useDemo();
  const pathname = usePathname();

  const isHome = pathname === "/";
  const getHref = (href: string) =>
    !isHome && href.startsWith("#") ? `/${href}` : href;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const util = "inline-flex items-center gap-1.5 transition hover:text-white";

  return (
    <>
      <div id="top" className="hidden bg-navy text-[12.5px] font-medium text-white/70 md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${SITE.phoneTel}`} className={util}>
              <Phone size={13} /> {SITE.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} className={util}>
              <Mail size={13} /> {SITE.email}
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a href={SITE.ustackUrl} className={util}>
              <Boxes size={13} /> U-Stack for Sellers
            </a>
            <a href="/track" className={util}>
              <PackageSearch size={13} /> Track Shipment
            </a>
            <a href={SITE.portalUrl} target="_blank" rel="noopener noreferrer" className={util}>
              <UserRound size={13} /> Portal Login
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-line bg-white transition-shadow ${
          scrolled ? "shadow-lift" : ""
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Logo href={isHome ? "#top" : "/"} />

          <nav className="hidden h-full items-center gap-7 lg:flex" aria-label="Primary">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <a
                  key={n.href}
                  href={getHref(n.href)}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full items-center whitespace-nowrap border-b-2 text-sm font-semibold transition ${
                    active
                      ? "border-ucsred text-navy"
                      : "border-transparent text-navy/70 hover:text-brand"
                  }`}
                >
                  {n.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={() => open("Express Hub")}
              className="btn btn-outline hidden !px-4 !py-2.5 !text-sm xl:inline-flex"
            >
              Franchise
            </button>
            <button
              type="button"
              onClick={() => open("Book A Demo")}
              className="btn btn-primary !px-4 !py-2.5 !text-sm"
            >
              Book A Demo
            </button>
          </div>

          <button
            type="button"
            className="shrink-0 rounded-md p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menu && (
          <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-line bg-white px-5 pb-6 lg:hidden">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={getHref(n.href)}
                onClick={() => setMenu(false)}
                className={`block border-b border-line py-3 text-[15px] font-semibold ${
                  pathname === n.href ? "text-ucsred" : "text-navy"
                }`}
              >
                {n.label}
              </a>
            ))}
            <a href={SITE.ustackUrl} className="block border-b border-line py-3 text-[15px] font-semibold text-navy">
              U-Stack for Sellers
            </a>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={SITE.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline !py-3 !text-sm"
              >
                Portal Login
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenu(false);
                  open("Book A Demo");
                }}
                className="btn btn-primary !py-3 !text-sm"
              >
                Book A Demo
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
