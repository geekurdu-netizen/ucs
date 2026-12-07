"use client";
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle, PhoneCall, ArrowRight, Sparkles } from "lucide-react";

type Kind = "Book A Demo" | "Request Access" | "Express Hub";

const Ctx = createContext<{ open: (k: Kind) => void }>({ open: () => {} });
export const useDemo = () => useContext(Ctx);

const SESSION_POPUP_KEY = "ucs_express_hub_popup_shown_v1";
const FRANCHISE_EMAIL = "info@ucs.com.pk";
const FRANCHISE_PHONE_RAW = "923214517420";
const FRANCHISE_PHONE_DISPLAY = "+923214517420";

export function DemoProvider({
  children,
  enableSessionPrompt = true,
}: {
  children: React.ReactNode;
  enableSessionPrompt?: boolean;
}) {
  const [kind, setKind] = useState<Kind | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [err, setErr] = useState("");

  const open = useCallback((k: Kind) => {
    setState("idle");
    setErr("");
    setKind(k);
    try {
      sessionStorage.setItem(SESSION_POPUP_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const close = useCallback(() => {
    setKind(null);
  }, []);

  // Trigger Express Hub popup at most once per session
  useEffect(() => {
    if (!enableSessionPrompt) return;
    try {
      if (sessionStorage.getItem(SESSION_POPUP_KEY)) return;
    } catch {
      return;
    }

    let triggered = false;
    const triggerOnce = () => {
      if (triggered || kind) return;
      triggered = true;
      try {
        sessionStorage.setItem(SESSION_POPUP_KEY, "1");
      } catch {
        // ignore
      }
      setState("idle");
      setErr("");
      setKind("Express Hub");
    };

    const timer = window.setTimeout(triggerOnce, 12000);
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.55) {
        triggerOnce();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enableSessionPrompt, kind]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const isFranchise = kind === "Express Hub";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d042d505-9245-4079-a8e4-d0a1bcfc83e8",
          subject: isFranchise
            ? `UCS Express Hub Franchise Inquiry: ${data.name} (${data.city || "Pakistan"})`
            : `UCS website: ${kind} from ${data.name}`,
          from_name: isFranchise ? "UCS Express Hub" : "UCS Website",
          recipient_email: FRANCHISE_EMAIL,
          Name: data.name,
          Phone: data.phone,
          City_or_Zone: data.city || "-",
          Business: data.business || "-",
          "Monthly Shipments": data.volume || "-",
          Franchise_Tier: data.tier || "-",
          Message: data.message || "-",
          Request_Type: kind,
        }),
      });

      const result = await res.json();

      if (result.success) {
        setState("done");
      } else {
        setErr(result.message || "Something went wrong. Please try again.");
        setState("error");
      }
    } catch {
      setErr("Network problem. Please try again.");
      setState("error");
    }
  }

  const field =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

  const isFranchise = kind === "Express Hub";

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {kind && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={kind}
              className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-panel sm:p-8"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  {isFranchise && state !== "done" && (
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-ucsred/10 px-2.5 py-1 text-xs font-bold text-ucsred">
                      <Sparkles size={13} /> Express Hub Opportunity
                    </span>
                  )}
                  <h2 className="font-display text-2xl font-bold text-navy">
                    {state === "done"
                      ? "Inquiry Received"
                      : isFranchise
                        ? "Launch a UCS Express Hub"
                        : kind === "Book A Demo"
                          ? "Book a Demo"
                          : "Request Portal Access"}
                  </h2>

                  {state !== "done" && (
                    <p className="mt-1 text-sm text-slate2">
                      {isFranchise
                        ? "Lock your city or pickup zone with UCS tech, multi-courier routing & COD rails."
                        : kind === "Book A Demo"
                          ? "Tell us about your shipping needs and we will call you back."
                          : "Request login credentials to access the UCS merchant dashboard."}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="rounded-md p-1 text-slate2 hover:bg-mist"
                >
                  <X size={20} />
                </button>
              </div>

              {isFranchise && state !== "done" && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-mist/70 p-3.5 text-xs text-navy/85">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Direct Desk: <strong>{FRANCHISE_PHONE_DISPLAY}</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/${FRANCHISE_PHONE_RAW}?text=${encodeURIComponent(
                          "Assalam-o-Alaikum, I am interested in the UCS Express Hub franchise opportunity."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 font-semibold text-white transition hover:bg-emerald-700"
                      >
                        <MessageCircle size={13} /> WhatsApp
                      </a>
                      <a
                        href={`tel:+${FRANCHISE_PHONE_RAW}`}
                        className="inline-flex items-center gap-1 rounded-md bg-navy px-2.5 py-1 font-semibold text-white transition hover:bg-brand"
                      >
                        <PhoneCall size={13} /> Call
                      </a>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate2">
                    Franchise queries route to{" "}
                    <a
                      href={`mailto:${FRANCHISE_EMAIL}`}
                      className="font-semibold text-navy underline"
                    >
                      {FRANCHISE_EMAIL}
                    </a>
                  </p>
                </div>
              )}

              {state === "done" ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand/10">
                    <svg
                      className="h-8 w-8 text-brand"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>

                  <p className="text-[15px] leading-relaxed text-slate2">
                    {isFranchise
                      ? `Thank you for your Express Hub application. Our partnerships desk (${FRANCHISE_EMAIL}) will review your territory and reach out shortly.`
                      : "Thank you for reaching out to Unilink Courier Solutions. A member of our commercial team will review your requirements and contact you within one business day."}
                  </p>

                  <div className="mt-8 border-t border-slate-100 pt-6">
                    <p className="mb-3 text-sm font-semibold text-navy">
                      Need immediate assistance?
                    </p>
                    <p className="mb-4 text-sm text-slate2">
                      {isFranchise ? (
                        <>
                          Call/WhatsApp{" "}
                          <a
                            href={`tel:+${FRANCHISE_PHONE_RAW}`}
                            className="font-semibold text-brand hover:underline"
                          >
                            {FRANCHISE_PHONE_DISPLAY}
                          </a>{" "}
                          or email{" "}
                          <a
                            href={`mailto:${FRANCHISE_EMAIL}`}
                            className="font-semibold text-brand hover:underline"
                          >
                            {FRANCHISE_EMAIL}
                          </a>
                        </>
                      ) : (
                        <>
                          Call us at{" "}
                          <a
                            href="tel:+923158022220"
                            className="font-semibold text-brand hover:underline"
                          >
                            +92 315 8022220
                          </a>
                        </>
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={close}
                    className="mt-4 w-full rounded-lg bg-navy px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-brand"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-5 space-y-3.5">
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <input
                    name="name"
                    required
                    placeholder="Your full name"
                    className={field}
                  />
                  <input
                    name="phone"
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp (0321 XXXXXXX)"
                    className={field}
                  />
                  {isFranchise ? (
                    <>
                      <input
                        name="city"
                        required
                        placeholder="Target city / area / hub zone"
                        className={field}
                      />
                      <select name="tier" defaultValue="" className={field}>
                        <option value="" disabled>
                          Preferred Express Hub model
                        </option>
                        <option>Pickup & Territory Partner</option>
                        <option>City / Cluster Express Hub</option>
                        <option>Regional Master Hub</option>
                      </select>
                    </>
                  ) : (
                    <>
                      <input
                        name="business"
                        placeholder="Business or brand name"
                        className={field}
                      />
                      <select name="volume" defaultValue="" className={field}>
                        <option value="" disabled>
                          Monthly shipments
                        </option>
                        <option>Under 300</option>
                        <option>300 to 1,000</option>
                        <option>1,000 to 5,000</option>
                        <option>5,000+</option>
                      </select>
                    </>
                  )}
                  <textarea
                    name="message"
                    rows={3}
                    placeholder={
                      isFranchise
                        ? "Share local merchant demand, space/fleet details, or questions"
                        : "Anything we should know? (optional)"
                    }
                    className={field}
                  />

                  {state === "error" && (
                    <p role="alert" className="text-sm text-ucsred">
                      {err}
                    </p>
                  )}

                  <button
                    disabled={state === "sending"}
                    className="w-full rounded-lg bg-ucsred px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-ucsred-dark disabled:opacity-60"
                  >
                    {state === "sending"
                      ? "Sending..."
                      : isFranchise
                        ? "Apply for Express Hub"
                        : "Send request"}
                  </button>

                  {isFranchise && (
                    <Link
                      href="/express-hub"
                      onClick={close}
                      className="flex items-center justify-center gap-1.5 pt-1 text-xs font-semibold text-brand hover:underline"
                    >
                      View full Express Hub playbook & ROI calculator{" "}
                      <ArrowRight size={13} />
                    </Link>
                  )}
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}