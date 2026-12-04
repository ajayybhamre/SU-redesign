import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";

/* ─────────────────────────────────────────────────────────────
   NoticeBell — ringing bell button + notice popup in one component.
   Drop <NoticeBell /> anywhere (Navbar, mobile menu, TopBar).

   Props:
     className — colours for the round button. Default matches the
                 translucent dark-mode (moon) button in the Navbar.
   ───────────────────────────────────────────────────────────── */

// ─────────────────────────────────────────────────────────────
// NOTICES
// Newest first. `id` must be unique — the bell badge re-appears whenever
// a notice with a new id is added at the top.
// `category` must match a key in CATEGORY_STYLES below.
// `lastDate` is optional.
// ─────────────────────────────────────────────────────────────
const NOTICES = [
  {
    id: "talent-hunt-2027",
    date: "2026-11-13",
    category: "Admissions",
    title: "Sandip Talent Hunt 2027 – Registration Open",
    lastDate: "30 Nov 2026",
    href: "/notices/talent-hunt-2027",
  },
  {
    id: "exam-schedule-winter-2026",
    date: "2026-11-10",
    category: "Exam",
    title: "Examination Schedule – Winter 2026",
    href: "/notices/exam-schedule-winter-2026",
  },
  {
    id: "circular-students-faculty",
    date: "2026-11-05",
    category: "Circular",
    title: "Important Circular for Students & Faculty",
    href: "/notices/circular-students-faculty",
  },
];

const VIEW_ALL_NOTICES_HREF = "#";

const CATEGORY_STYLES = {
  Admissions: "bg-[#F06D7A] text-white",
  Exam: "bg-[#9CCBEF] text-white",
  Circular: "bg-[#5FBF8F] text-white",
  Event: "bg-[#F5A524] text-white",
  General: "bg-slate-400 text-white",
};

const SEEN_KEY = "su_last_seen_notice";


// ─────────────────────────────────────────────────────────────
// Animations (kept here so no tailwind.config changes are needed)
// ─────────────────────────────────────────────────────────────
const NoticeStyles = () => (
  <style>{`
    /* bell swings, then rests — repeats */
    @keyframes su-bell-swing {
      0%, 40%, 100% { transform: rotate(0); }
      4%  { transform: rotate(22deg); }
      8%  { transform: rotate(-20deg); }
      12% { transform: rotate(14deg); }
      16% { transform: rotate(-10deg); }
      20% { transform: rotate(6deg); }
      24% { transform: rotate(-3deg); }
      28% { transform: rotate(0); }
    }
    /* ripple rings spreading out behind the bell */
    @keyframes su-ripple {
      0%   { transform: scale(0.5); opacity: 0.9; }
      100% { transform: scale(2.4); opacity: 0; }
    }
    /* radar ping behind the count badge */
    @keyframes su-badge-ping {
      0%   { transform: scale(1);   opacity: 0.7; }
      75%, 100% { transform: scale(2); opacity: 0; }
    }
    @keyframes su-fade-in   { from { opacity: 0; } to { opacity: 1; } }
    @keyframes su-pop-in    {
      from { opacity: 0; transform: translateY(-16px) scale(0.96); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes su-row-in    {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes su-megaphone {
      0%, 100% { transform: rotate(-8deg); }
      50%      { transform: rotate(4deg); }
    }
    .su-bell-swing  { animation: su-bell-swing 3s ease-in-out infinite; transform-origin: 50% 10%; }
    .su-ripple      { animation: su-ripple 2.4s cubic-bezier(0,0,.2,1) infinite; }
    .su-badge-ping  { animation: su-badge-ping 1.6s cubic-bezier(0,0,.2,1) infinite; }
    .su-fade-in     { animation: su-fade-in 0.25s ease-out both; }
    .su-pop-in      { animation: su-pop-in 0.35s cubic-bezier(.2,.9,.3,1.2) both; }
    .su-row-in      { animation: su-row-in 0.4s ease-out both; }
    .su-megaphone   { animation: su-megaphone 1.8s ease-in-out infinite; transform-origin: 70% 60%; }
    .group:hover .su-bell-swing { animation-duration: 0.9s; }
    @media (prefers-reduced-motion: reduce) {
      .su-bell-swing, .su-ripple, .su-badge-ping,
      .su-fade-in, .su-pop-in, .su-row-in, .su-megaphone {
        animation: none !important;
      }
    }
  `}</style>
);

// ─────────────────────────────────────────────────────────────
// Icons (inline SVG — no extra packages)
// ─────────────────────────────────────────────────────────────
const BellIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a1.5 1.5 0 0 0-1.5 1.5v.6A6.5 6.5 0 0 0 5.5 10.5v3.6l-1.7 2.6A1 1 0 0 0 4.6 18h14.8a1 1 0 0 0 .8-1.3l-1.7-2.6v-3.6a6.5 6.5 0 0 0-5-6.4v-.6A1.5 1.5 0 0 0 12 2Zm-2.6 17.5a2.7 2.7 0 0 0 5.2 0H9.4Z" />
  </svg>
);

const CloseIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const ArrowIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const MegaphoneIcon = ({ className = "" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    {/* body */}
    <path d="M10 26h8l24-12v36L18 38h-8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z" fill="#fff" />
    <path d="M42 14v36" stroke="#d1d5db" strokeWidth="2" />
    {/* mouth */}
    <ellipse cx="44" cy="32" rx="4" ry="18" fill="#D7193F" />
    {/* handle */}
    <path d="M16 38l4 12a3 3 0 0 0 3 2h3a2 2 0 0 0 2-2.6L24 40" fill="#D7193F" />
    {/* sound lines */}
    <path d="M53 22l6-4M54 32h7M53 42l6 4" stroke="#D7193F" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
const formatDateParts = (iso) => {
  const d = new Date(iso + "T00:00:00");
  return {
    day: String(d.getDate()).padStart(2, "0"),
    monthYear: d.toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
  };
};

const readSeen = () => {
  try {
    return localStorage.getItem(SEEN_KEY);
  } catch {
    return null;
  }
};

const writeSeen = (id) => {
  try {
    localStorage.setItem(SEEN_KEY, id);
  } catch {
    /* storage unavailable — badge just shows again next visit */
  }
};

// Count notices newer than the last one the visitor saw
const countUnseen = (lastSeenId) => {
  if (!lastSeenId) return NOTICES.length;
  const idx = NOTICES.findIndex((n) => n.id === lastSeenId);
  return idx === -1 ? NOTICES.length : idx;
};

// ─────────────────────────────────────────────────────────────
// Bell button
// ─────────────────────────────────────────────────────────────
function BellButton({ count, onClick, className }) {
  const hasUnseen = count > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={hasUnseen ? `Notices, ${count} new` : "Notices"}
      aria-haspopup="dialog"
      className={`group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8264B]/60 ${className}`}
    >
      {/* three ripple rings, one after another, spreading out continuously */}
      {[0, 0.8, 1.6].map((delay) => (
        <span
          key={delay}
          className="su-ripple pointer-events-none absolute inset-0 rounded-full border-2 border-[#FF3B5C]"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}

      {/* bell — swings, rests, repeats (faster on hover) */}
      <BellIcon className="su-bell-swing relative h-5 w-5" />

      {/* count badge (hides after the popup is opened) */}
      {hasUnseen && (
        <span className="absolute -right-1 -top-1 z-10 h-[18px] min-w-[18px] rounded-full bg-[#E8264B] px-1 text-center text-[10px] font-bold leading-[18px] text-white shadow ring-2 ring-black/30">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Notice popup
// ─────────────────────────────────────────────────────────────
function NoticeModal({ onClose }) {
  // ESC to close + lock page scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="su-fade-in fixed inset-0 z-[1000] flex items-start justify-center bg-black/50 backdrop-blur-[2px] px-4 pt-24 sm:pt-32"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="su-notice-title"
        className="su-pop-in w-full max-w-[580px] max-h-[calc(100vh-8rem)] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div className="relative shrink-0 overflow-hidden bg-[#0d2a6b] px-6 py-5 sm:px-8">
          {/* red diagonal accents */}
          <span className="absolute -right-10 bottom-0 h-full w-48 bg-[#D7193F] [clip-path:polygon(60%_0,100%_0,100%_100%,0_100%)]" />
          <span className="absolute -right-4 bottom-0 h-1/2 w-56 bg-[#1e3f8f] [clip-path:polygon(100%_0,100%_100%,0_100%)] opacity-70" />

          <div className="relative flex items-center gap-5">
            <MegaphoneIcon className="su-megaphone w-14 h-14 shrink-0 drop-shadow" />
            <span className="h-12 w-px bg-white/40" />
            <div>
              <h2 id="su-notice-title" className="text-white text-2xl sm:text-3xl font-bold leading-tight">
                Notice
              </h2>
              <p className="text-white/85 text-sm sm:text-base">Latest Updates &amp; Announcements</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notices"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/90 text-white transition hover:bg-white hover:text-[#0d2a6b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* ── List ── */}
        <ul className="flex-1 overflow-y-auto px-5 sm:px-6 divide-y divide-slate-200">
          {NOTICES.length === 0 && (
            <li className="py-10 text-center text-slate-500">No notices right now. Check back soon.</li>
          )}

          {NOTICES.map((notice, i) => {
            const { day, monthYear } = formatDateParts(notice.date);
            return (
              <li
                key={notice.id}
                className="su-row-in flex items-center gap-4 py-4"
                style={{ animationDelay: `${120 + i * 70}ms` }}
              >
                <div className="flex w-[76px] shrink-0 flex-col items-center justify-center rounded-lg bg-[#E8EEFB] py-2 text-[#0d2a6b]">
                  <span className="text-2xl font-bold leading-none">{day}</span>
                  <span className="mt-1 text-xs font-medium">{monthYear}</span>
                </div>

                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block rounded-md px-2 py-0.5 text-xs font-medium ${
                      CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.General
                    }`}
                  >
                    {notice.category}
                  </span>
                  <p className="mt-1 font-semibold text-[#0d1b3e] leading-snug">{notice.title}</p>
                  {notice.lastDate && (
                    <p className="mt-0.5 text-xs text-slate-600">Last Date: {notice.lastDate}</p>
                  )}
                </div>

                {notice.href && (
                  <a
                    href={notice.href}
                    className="group flex shrink-0 items-center gap-1 text-sm font-semibold text-[#D7193F] underline underline-offset-2 hover:text-[#a8102e]"
                  >
                    <span className="hidden sm:inline">View Details</span>
                    <span className="sm:hidden">View</span>
                    <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        {/* ── Footer ── */}
        <div className="shrink-0 bg-[#F1F4FA] px-6 py-4 flex justify-center">
          <a
            href={VIEW_ALL_NOTICES_HREF}
            className="group inline-flex items-center gap-2 rounded-full bg-[#0d1b3e] px-7 py-2.5 font-semibold text-white shadow-md transition hover:bg-[#D7193F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d1b3e] focus-visible:ring-offset-2"
          >
            View All Notices
            <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ─────────────────────────────────────────────────────────────
// Public component
// ─────────────────────────────────────────────────────────────
export default function NoticeBell({
  className = "bg-white/20 text-white backdrop-blur-md hover:bg-white/30",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [unseenCount, setUnseenCount] = useState(0);

  // Read seen-state on the client only (safe for SSR / Next.js)
  useEffect(() => {
    setUnseenCount(countUnseen(readSeen()));
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    if (NOTICES[0]) {
      writeSeen(NOTICES[0].id);
      setUnseenCount(0);
    }
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <NoticeStyles />
      <BellButton count={unseenCount} onClick={open} className={className} />
      {isOpen && <NoticeModal onClose={close} />}
    </>
  );
}