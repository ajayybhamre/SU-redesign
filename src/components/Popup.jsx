import { useCallback, useEffect, useState } from "react";
import { FaTimes, FaPhoneAlt, FaGraduationCap } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import HeroEnquiryForm from "../pages/Home/Hero/HeroEnquiryForm"; // adjust path if needed

/* Student task pages where the enquiry popup should never appear */
const NO_POPUP_PATHS = ["/result/", "/how-to-apply/transcript-application"];

/* Popup animations – kept here so the component is self-contained */
const POPUP_CSS = `
.su-stage { perspective: 1200px; }

/* Backdrop: circular reveal from center */
@keyframes su-reveal {
  from { clip-path: circle(0% at 50% 50%); }
  to   { clip-path: circle(150% at 50% 50%); }
}
@keyframes su-fade-out { from { opacity: 1 } to { opacity: 0 } }
.su-backdrop-in  { animation: su-reveal .6s cubic-bezier(.65,0,.35,1) both; }
.su-backdrop-out { animation: su-fade-out .35s ease-in forwards; }

/* Card: 3D swing-down from the top edge */
@keyframes su-flip-in {
  0%   { opacity: 0; transform: rotateX(-75deg) translateY(-60px) scale(.9); filter: blur(8px); }
  60%  { opacity: 1; transform: rotateX(10deg) translateY(0) scale(1.02); filter: blur(0); }
  80%  { transform: rotateX(-4deg) scale(1); }
  100% { opacity: 1; transform: rotateX(0) scale(1); filter: none; }
}
@keyframes su-flip-out {
  from { opacity: 1; transform: rotateX(0) scale(1); }
  to   { opacity: 0; transform: rotateX(60deg) translateY(40px) scale(.9); filter: blur(6px); }
}
.su-card-in  { transform-origin: top center; animation: su-flip-in .9s cubic-bezier(.22,1,.36,1) .15s both; }
.su-card-out { transform-origin: top center; animation: su-flip-out .35s ease-in forwards; }

/* Content: staggered rise */
@keyframes su-rise { from { opacity: 0; transform: translateY(16px) } to { opacity: 1; transform: none } }
.su-stagger { animation: su-rise .5s cubic-bezier(.22,1,.36,1) both; }

/* Header: one-time light sweep */
@keyframes su-shine {
  from { transform: translateX(-120%) skewX(-20deg); }
  to   { transform: translateX(260%) skewX(-20deg); }
}
.su-shine::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 40%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.28), transparent);
  animation: su-shine 1.1s ease-out 1s both; pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .su-backdrop-in, .su-backdrop-out, .su-card-in, .su-card-out,
  .su-stagger, .su-shine::after { animation-duration: .01ms; animation-delay: 0s; }
}
`;

export default function Popup() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const { pathname } = useLocation();
  const hidden =
    pathname !== "/result/results" &&
    NO_POPUP_PATHS.some((path) => pathname.startsWith(path));

  const closePopup = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 250);
  }, []);

  /* Open after 2 seconds */
  useEffect(() => {
    if (hidden) return undefined;
    const timer = setTimeout(() => setOpen(true), 2000);
    return () => clearTimeout(timer);
  }, [hidden]);

  /* Lock page scroll + close on Escape while open */
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closePopup();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closePopup]);

  if (!open || hidden) return null;

  return (
    <>
      <style>{POPUP_CSS}</style>

      <div
        className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm ${
          closing ? "su-backdrop-out" : "su-backdrop-in"
        }`}
        onClick={closePopup}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
      >
        <div
          className={`relative my-auto w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ${
            closing ? "su-card-out" : "su-card-in"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            type="button"
            aria-label="Close"
            onClick={closePopup}
            className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:rotate-90 hover:bg-white hover:text-red-700"
          >
            <FaTimes size={15} />
          </button>

          {/* ---------- Header banner ---------- */}
          <div className="relative overflow-hidden bg-gradient-to-br from-red-800 via-red-700 to-red-950 px-6 pb-12 pt-7 text-white">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -left-8 bottom-0 h-24 w-24 rounded-full bg-white/5" />

            <div className="relative flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <FaGraduationCap size={24} className="text-yellow-300" />
              </div>
              <div className="pr-8">
                <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-300" />
                  Admissions Open 2026
                </span>
                <h2 id="popup-title" className="text-2xl font-bold leading-tight">
                  Start Your Journey With Us
                </h2>
              
              </div>
            </div>

            {/* curved bottom edge */}
            <svg
              className="absolute bottom-0 left-0 w-full text-white"
              viewBox="0 0 400 30"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 30 Q200 -10 400 30 Z" fill="currentColor" />
            </svg>
          </div>

          {/* ---------- NPF widget ---------- */}
          <div className="-mt-4 px-4 pb-4 sm:px-5">
            <HeroEnquiryForm variant="light" title={null} height={350} />
          </div>

          {/* ---------- Helpline strip ---------- */}
          <a
            href="tel:18002122714"
            className="flex items-center justify-center gap-2 border-t border-gray-100 bg-red-50 py-3 text-sm text-gray-700 transition hover:bg-red-100"
          >
            <FaPhoneAlt className="text-red-700" size={12} />
            Need help? Call
            <span className="font-semibold text-red-800">1800-212-2714</span>
          </a>
        </div>
      </div>
    </>
  );
}