import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { HiXMark } from "react-icons/hi2";
import { ADMISSION_YEAR } from "../../utils/siteConfig";

// Your existing NoPaperForms form (same one used in the home hero).
import HeroEnquiryForm from "../../pages/Home/Hero/HeroEnquiryForm";

/* ─────────────────────────────────────────────────────────────
   SETTINGS — edit these
   ───────────────────────────────────────────────────────────── */
const FORM_HEIGHT = 430;        // px height of the NPF form inside the panel
const OPEN_DELAY_MS = 1000;     // slide in this long after each page opens
const HIDE_AFTER_SCROLL = 0.2;  // slide out once the visitor has scrolled this much of the page (0.5 = half)
const SHOW_AGAIN_ON_SCROLL_UP = true; // slide back in when they scroll back above that point
const SNOOZE_HOURS = 0;         // 0 = slide in on every page. e.g. 24 = after closing, wait 24 h
const HIDE_ON_PATHS = ["/apply"]; // pages where it should never open

const STORAGE_KEY = "su_enquiry_closed_at";

/* ─────────────────────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────────────────────── */
const isSnoozed = () => {
  if (!SNOOZE_HOURS) return false;
  try {
    const closedAt = Number(localStorage.getItem(STORAGE_KEY));
    return closedAt && Date.now() - closedAt < SNOOZE_HOURS * 60 * 60 * 1000;
  } catch {
    return false;
  }
};

const snooze = () => {
  if (!SNOOZE_HOURS) return;
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    /* storage blocked — it will just open again */
  }
};

// 0 at the top of the page, 1 at the bottom
const getScrollProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? window.scrollY / max : 0;
};

/*
  Open it from anywhere (e.g. an "Enquire Now" button):
    import { openEnquiry } from ".../EnquiryPopup";
    <button onClick={openEnquiry}>Enquire Now</button>
*/
export const openEnquiry = () => window.dispatchEvent(new Event("open-enquiry"));

/* ─────────────────────────────────────────────────────────────
   Component — render ONCE in App.jsx (inside the Router, outside <Routes>)
   ───────────────────────────────────────────────────────────── */
export default function EnquiryPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);              // opened (by timer or button), not closed with ✕
  const [scrolledPast, setScrolledPast] = useState(false); // visitor scrolled past HIDE_AFTER_SCROLL
  const [mounted, setMounted] = useState(false);        // form iframe loads on first open only

  const show = useCallback(() => {
    setMounted(true);
    // wait two frames so the panel is in the page (off-screen) first,
    // then open it — this is what makes it visibly slide in from the right
    requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    snooze();
  }, []);

  // Slide in on EVERY page the visitor opens (runs again when the URL path changes)
  useEffect(() => {
    setScrolledPast(false);

    if (HIDE_ON_PATHS.some((p) => pathname.startsWith(p))) {
      setOpen(false);
      return undefined;
    }
    if (isSnoozed()) return undefined;

    const t = setTimeout(show, OPEN_DELAY_MS);
    return () => clearTimeout(t);
  }, [pathname, show]);

  // Hide after scrolling past HIDE_AFTER_SCROLL of the page
  useEffect(() => {
    let ticking = false;

    const check = () => {
      ticking = false;
      const past = getScrollProgress() >= HIDE_AFTER_SCROLL;
      setScrolledPast((prev) => {
        if (past) return true;
        return SHOW_AGAIN_ON_SCROLL_UP ? false : prev; // stay hidden if "show again" is off
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(check);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Open from other buttons, close on Escape
  useEffect(() => {
    const onOpen = () => {
      setScrolledPast(false); // an explicit button click always shows it
      show();
    };
    const onKey = (e) => e.key === "Escape" && open && close();
    window.addEventListener("open-enquiry", onOpen);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("open-enquiry", onOpen);
      document.removeEventListener("keydown", onKey);
    };
  }, [show, close, open]);

  if (!mounted) return null;

  const visible = open && !scrolledPast;

  return (
    /* Panel — slides in from the right edge and stays fixed while scrolling.
       Stays mounted after first open so the form keeps what was typed. */
    <div
      role="dialog"
      aria-label="Enquire Now"
      aria-hidden={!visible}
      className={`
        fixed right-0 top-1/2 z-[95]
        w-[min(380px,calc(100vw-16px))]
        max-h-[90vh]
        flex flex-col
        overflow-hidden
        rounded-l-2xl
        bg-white dark:bg-slate-900
        shadow-2xl shadow-black/30
        ring-1 ring-black/5 dark:ring-white/10
        transition-transform duration-500 ease-[cubic-bezier(.2,.9,.3,1)]
        ${visible ? "visible -translate-y-1/2 translate-x-0" : "invisible pointer-events-none -translate-y-1/2 translate-x-full"}
      `}
    >
      {/* Header */}
      <div className="relative shrink-0 bg-gradient-to-r from-red-700 via-red-600 to-[#0B192C] px-5 py-4 text-white">
        <h2 className="text-lg font-bold leading-tight">Enquire Now</h2>
        <p className="mt-1 text-xs text-white/85">
          Admissions {ADMISSION_YEAR} · Our team will call you back
        </p>

        <button
          type="button"
          onClick={close}
          aria-label="Close enquiry form"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/15 transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <HiXMark className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* NoPaperForms form (your HeroEnquiryForm, plain white style, no title) */}
      <div className="flex-1 overflow-y-auto bg-white p-3">
        <HeroEnquiryForm variant="light" title={null} height={FORM_HEIGHT} />
      </div>
    </div>
  );
}