import Footer from "./Footer";
import Header from "./Header";
import { SITE } from "@/lib/site";

export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: [string, React.ReactNode][];
}) {
  return (
    <>
      <Header />
      <main className="container-x py-14">
        <div className="max-w-3xl">
          <p className="eyebrow">{"UniLink Courier Solutions (PVT) Ltd."}</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">{title}</h1>
          <p className="mt-2 text-sm text-slate2">Last updated {updated}</p>
          {sections.map(([heading, body]) => (
            <section key={heading} className="mt-9">
              <h2 className="font-display text-xl font-bold text-navy">{heading}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate2">{body}</div>
            </section>
          ))}
          <address className="mt-10 border-t border-line pt-6 text-sm not-italic leading-relaxed text-slate2">
            {SITE.legalName}
            <br />
            {SITE.address}
          </address>
        </div>
      </main>
      <Footer />
    </>
  );
}
