"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV } from "@/lib/site";
import { useDemo } from "./DemoModal";

const PORTAL_URL = "https://app.ucs.com.pk";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { open } = useDemo();
  const pathname = usePathname();

  const isHome = pathname === "/";
  const getHref = (href: string) => {
    if (isHome) return href;
    if (href.startsWith("#")) return `/${href}`;
    return href;
  };

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 transition ${
        scrolled
          ? "border-b border-slate-200/70 bg-white/85 backdrop-blur-lg"
          : "bg-white"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Logo href={isHome ? "#top" : "/"} />

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label="Primary"
        >
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <a
                key={n.href}
                href={getHref(n.href)}
                className={`whitespace-nowrap shrink-0 text-[13.5px] font-medium transition ${
                  active ? "font-semibold text-ucsred" : "text-navy/75 hover:text-brand"
                }`}
              >
                {n.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 shrink-0 lg:flex">
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 px-3 py-1.5 text-[13px] font-semibold text-navy transition hover:border-slate-300 hover:bg-mist"
          >
            Portal Login
          </a>
          <button
            type="button"
            onClick={() => open("Express Hub")}
            className="whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-navy transition hover:bg-mist"
          >
            Franchise
          </button>
          <button
            type="button"
            onClick={() => open("Book A Demo")}
            className="whitespace-nowrap shrink-0 rounded-lg bg-ucsred px-3.5 py-1.5 text-[13px] font-semibold text-white transition hover:bg-ucsred-dark"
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
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menu && (
        <div className="border-t border-slate-200 bg-white px-5 pb-5 lg:hidden">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <a
                key={n.href}
                href={getHref(n.href)}
                onClick={() => setMenu(false)}
                className={`block py-2.5 text-sm font-semibold ${
                  active ? "text-ucsred" : "text-navy"
                }`}
              >
                {n.label}
              </a>
            );
          })}

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-300 py-2 text-center text-xs font-semibold text-navy"
            >
              Portal Login
            </a>
            <Link
              href="/express-hub"
              onClick={() => setMenu(false)}
              className="rounded-lg border border-slate-300 py-2 text-center text-xs font-semibold text-navy"
            >
              Express Hub
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                open("Book A Demo");
              }}
              className="rounded-lg bg-ucsred py-2 text-xs font-semibold text-white"
            >
              Book A Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}