import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import {
  Briefcase,
  ChevronDown,
  ClipboardList,
  ExternalLink,
  Phone,
  User,
  Users,
} from "lucide-react";
import menuData from "./menuData";

// ─────────────────────────────────────────────────────────────
// TOPBAR LINKS (left side)
// Add / remove / reorder here — no JSX changes needed.
// Set `href: null` for a placeholder link that isn't clickable yet.
// ─────────────────────────────────────────────────────────────
const TOPBAR_LINKS = [
  {
    label: "Students Login",
    href: "https://erp.sandipuniversity.com/login/index/student",
    icon: User,
  },
  {
    label: "Examination",
    href: "/coe", // placeholder — link TBD
    icon: ClipboardList,
  },
  {
    label: "SUN Clubs",
    href: "https://www.sandipuniversity.edu.in/sunclub/sun-home.php",
    icon: Users,
  },
  {
    label: "Careers",
    href: "/jobs/jobs/",
    icon: Briefcase,
  },
];

// Right side
const HELPLINE = { label: "1800-212-2714", tel: "tel:18002122714" }; // confirm with your team
const TOUR_360_HREF = "https://www.sandipuniversity.edu.in/360/";

// ─────────────────────────────────────────────────────────────
// HIGHLIGHTED EXAM LINKS (right side, shown as coloured pills)
// Change `label`, `style` (pill colours) or `dot` (pulsing dot colour) here.
// ─────────────────────────────────────────────────────────────
const HIGHLIGHT_LINKS = [
  {
    label: "SUAT",
    href: "https://suat-apply.sandipuniversity.edu.in/",
    style: "bg-[#D7193F] text-white hover:bg-[#b5122f]",
    dot: "bg-white",
  },
  {
    label: "SU-JEE",
    href: "https://www.sandipuniversity.edu.in/su-jee-exam/sujee_exam.php",
    style: "bg-[#E3C567] text-[#0B192C] hover:bg-[#d4b24f]",
    dot: "bg-[#0B192C]",
  },
];

// "Our Institutions" links come from menuData (the item marked desktopHidden),
// so they are edited in ONE place and also appear in the mobile menu.
const INSTITUTION_LINKS =
  menuData.find((m) => m.desktopHidden)?.sections?.flatMap((s) => s.links) ?? [];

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
  // Placeholders — replace each with a real notice when it is available
  // (just delete the `comingSoon: true` line and fill in the fields).
  {
    id: "coming-soon-2",
    date: "2026-11-10",
    category: "General",
    title: "Coming Soon",
    comingSoon: true,
  },
  {
    id: "coming-soon-3",
    date: "2026-11-05",
    category: "General",
    title: "Coming Soon",
    comingSoon: true,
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
    @keyframes su-orbit-spin { to { transform: rotate(360deg); } }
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
    .su-orbit       { animation: su-orbit-spin 3.5s linear infinite; transform-origin: 50% 50%; }
    .su-fade-in     { animation: su-fade-in 0.25s ease-out both; }
    .su-pop-in      { animation: su-pop-in 0.35s cubic-bezier(.2,.9,.3,1.2) both; }
    .su-row-in      { animation: su-row-in 0.4s ease-out both; }
    .su-megaphone   { animation: su-megaphone 1.8s ease-in-out infinite; transform-origin: 70% 60%; }
    .group:hover .su-bell-swing { animation-duration: 0.9s; }
    .group:hover .su-orbit { animation-duration: 1.2s; }

    /* mobile: horizontally scrolling links without a visible scrollbar */
    .su-no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
    .su-no-scrollbar::-webkit-scrollbar { display: none; }

    @media (prefers-reduced-motion: reduce) {
      .su-bell-swing, .su-orbit, .su-fade-in, .su-pop-in, .su-row-in, .su-megaphone {
        animation: none !important;
      }
    }
  `}</style>
);

// ─────────────────────────────────────────────────────────────
// Icons (inline SVG)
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
    <path d="M10 26h8l24-12v36L18 38h-8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4Z" fill="#fff" />
    <path d="M42 14v36" stroke="#d1d5db" strokeWidth="2" />
    <ellipse cx="44" cy="32" rx="4" ry="18" fill="#D7193F" />
    <path d="M16 38l4 12a3 3 0 0 0 3 2h3a2 2 0 0 0 2-2.6L24 40" fill="#D7193F" />
    <path d="M53 22l6-4M54 32h7M53 42l6 4" stroke="#D7193F" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// small 360° ring icon with a spinning arc
const Tour360Icon = () => (
  <span className="relative grid h-6 w-6 place-items-center">
    <svg viewBox="0 0 24 24" className="su-orbit absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="#E3C567" strokeWidth="1.6" strokeDasharray="46 17" strokeLinecap="round" />
    </svg>
    <span className="text-[7px] font-extrabold leading-none">360</span>
  </span>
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

const REAL_NOTICES = NOTICES.filter((n) => !n.comingSoon);

const countUnseen = (lastSeenId) => {
  if (!lastSeenId) return REAL_NOTICES.length;
  const idx = REAL_NOTICES.findIndex((n) => n.id === lastSeenId);
  return idx === -1 ? REAL_NOTICES.length : idx;
};

// ─────────────────────────────────────────────────────────────
// Quick links (left side on desktop, scrolling row on mobile)
// ─────────────────────────────────────────────────────────────
function QuickLinks({ className = "", itemClass = "" }) {
  return (
    <nav aria-label="Quick links" className={className}>
      {TOPBAR_LINKS.map((link) => {
        const Icon = link.icon;
        return link.href ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium text-white/85 transition-colors duration-300 hover:text-white ${itemClass}`}
          >
            {Icon && <Icon className="h-3.5 w-3.5 text-[#E3C567]" />}
            {link.label}
          </a>
        ) : (
          <span
            key={link.label}
            className={`inline-flex shrink-0 cursor-not-allowed items-center gap-1.5 whitespace-nowrap text-white/40 ${itemClass}`}
            title="Coming soon"
          >
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {link.label}
          </span>
        );
      })}
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────
// Highlighted exam pills (SUAT, SU-JEE)
// ─────────────────────────────────────────────────────────────
// function HighlightLinks() {
//   return (
//     <div className="flex items-center gap-2">
//       {HIGHLIGHT_LINKS.map((link) => (
//         <a
//           key={link.label}
//           href={link.href}
//           target="_blank"
//           rel="noopener noreferrer"
//           className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold tracking-wide shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${link.style}`}
//         >
//           {/* pulsing dot */}
//           <span className="relative flex h-1.5 w-1.5">
//             <span
//               className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 motion-reduce:hidden ${link.dot}`}
//             />
//             <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${link.dot}`} />
//           </span>
//           {link.label}
//           <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
//         </a>
//       ))}
//     </div>
//   );
// }

// ─────────────────────────────────────────────────────────────
// 360° tour link — text label hidden on very small phones
// ─────────────────────────────────────────────────────────────
function Tour360Link() {
  return (
    <a
      href={TOUR_360_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="360° Tour"
      className="group inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[13px] font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
    >
      <Tour360Icon />
      <span className="hidden sm:inline">360° Tour</span>
    </a>
  );
}

// ─────────────────────────────────────────────────────────────
// Compact bell (32px) — fits the slim bar
// ─────────────────────────────────────────────────────────────
function NoticeBell({ count, onClick }) {
  const hasUnseen = count > 0;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={hasUnseen ? `Notices, ${count} new` : "Notices"}
      aria-haspopup="dialog"
      className="group relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 text-white/85 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <span className="relative grid h-6 w-6 place-items-center">
        <BellIcon className="su-bell-swing h-4 w-4" />
        {hasUnseen && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-[#E8264B] opacity-60 motion-reduce:hidden" />
            <span className="relative h-4 min-w-[16px] rounded-full bg-[#E8264B] px-1 text-center text-[9px] font-bold leading-4 text-white">
              {count > 9 ? "9+" : count}
            </span>
          </span>
        )}
      </span>
      <span className="hidden text-[13px] font-medium sm:inline">Notices</span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// "Our Institutions" dropdown (desktop only — on mobile these
// links are already in the mobile menu via menuData)
// ─────────────────────────────────────────────────────────────
function InstitutionsMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => !wrap.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (INSTITUTION_LINKS.length === 0) return null;

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[13px] font-medium text-white/85 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        Our Institutions
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute right-0 top-full z-[70] mt-2 w-72 origin-top-right rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xl shadow-slate-900/20 transition duration-200 dark:border-white/10 dark:bg-[#15151A] ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        {INSTITUTION_LINKS.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-red-50 hover:text-[#C8102E] dark:text-white/85 dark:hover:bg-white/5"
            >
              {Icon && (
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 transition group-hover:bg-[#C8102E] group-hover:text-white dark:bg-white/10 dark:text-white/80">
                  <Icon size={15} />
                </span>
              )}
              <span className="flex-1 text-sm font-semibold">{link.title}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-50" />
            </a>
          );
        })}
      </div>
    </div>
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
      className="su-fade-in fixed inset-0 z-[1000] flex items-start justify-center bg-black/50 backdrop-blur-[2px] px-4 pt-16 sm:pt-32"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="su-notice-title"
        className="su-pop-in w-full max-w-[580px] max-h-[calc(100vh-6rem)] sm:max-h-[calc(100vh-8rem)] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5"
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
            className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white/90 text-white transition hover:bg-white hover:text-[#0d2a6b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
            if (notice.comingSoon) {
              return (
                <li
                  key={notice.id}
                  className="su-row-in flex items-center gap-4 py-4"
                  style={{ animationDelay: `${120 + i * 70}ms` }}
                >
                  <div className="flex w-[76px] shrink-0 flex-col items-center justify-center rounded-lg bg-slate-100 py-2 text-slate-400">
                    <BellIcon className="h-6 w-6" />
                    <span className="mt-1 text-xs font-medium">Soon</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-md bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-500">
                      Notice
                    </span>
                    <p className="mt-1 font-semibold leading-snug text-slate-400">Coming Soon</p>
                  </div>
                </li>
              );
            }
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
        {REAL_NOTICES.length > 0 && (
          <div className="shrink-0 bg-[#F1F4FA] px-6 py-4 flex justify-center">
            <a
              href={VIEW_ALL_NOTICES_HREF}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0d1b3e] px-7 py-2.5 font-semibold text-white shadow-md transition hover:bg-[#D7193F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d1b3e] focus-visible:ring-offset-2"
            >
              View All Notices
              <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

// ─────────────────────────────────────────────────────────────
// TopBar — slim utility bar.
//   Over the hero (overlay pages): see-through dark glass that blends into the photo
//   Other pages:                    solid navy
//   Desktop (xl+): one row, same width + padding as the Navbar.
//   Mobile/tablet: two compact rows —
//     row 1: quick links (swipe sideways if they don't fit)
//     row 2: SUAT / SU-JEE pills + 360° tour + notices bell
// ─────────────────────────────────────────────────────────────
const Divider = () => <span aria-hidden="true" className="h-4 w-px bg-white/20" />;

function TopBar({ overlay = false, scrolled = false, helpline = null }) {
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);
  const [unseenCount, setUnseenCount] = useState(0);

  useEffect(() => {
    setUnseenCount(countUnseen(readSeen()));
  }, []);

  const openNotices = useCallback(() => {
    setIsNoticeOpen(true);
    if (REAL_NOTICES[0]) {
      writeSeen(REAL_NOTICES[0].id);
      setUnseenCount(0);
    }
  }, []);

  const closeNotices = useCallback(() => setIsNoticeOpen(false), []);

  const isTransparent = overlay && !scrolled;

  // On overlay pages, TopBar disappears once scrolled — only the floating
  // Navbar pill remains. The popup stays mounted if it's open.
  const hideBar = overlay && scrolled;

  return (
    <>
      <NoticeStyles />

      {!hideBar && (
        <div
          className={`relative z-[60] text-white transition-colors duration-500 ${
            isTransparent ? "bg-[#0B192C]/85 backdrop-blur-md" : "bg-[#0B192C]"
          }`}
        >
          {/* thin gold rule — the hanging logo pennant starts from here */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent"
          />

          {/* ── Desktop (xl and up): single row ── */}
          <div className="mx-auto hidden h-12 max-w-[1600px] items-center justify-between px-8 xl:flex">
            <QuickLinks className="flex items-center gap-6" itemClass="text-[13px]" />

            {/* right: helpline (when passed) · institutions · 360° · notices */}
            <div className="flex items-center gap-3">
              {helpline && (
                <a
                  href={helpline.tel}
                  aria-label={`${helpline.sublabel || "Admission Helpline"}: ${helpline.label}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold text-white ring-1 ring-white/15 transition hover:bg-[#C8102E] hover:ring-[#C8102E]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E3C567]" />
                  <span className="font-medium text-white/80">Admission Helpline:</span>
                  <span>{helpline.label}</span>
                </a>
              )}

              {/* <HighlightLinks /> */}
              <Divider />

              <InstitutionsMenu />
              {INSTITUTION_LINKS.length > 0 && <Divider />}

              <Tour360Link />
              <Divider />
              <NoticeBell count={unseenCount} onClick={openNotices} />
            </div>
          </div>

          {/* ── Mobile & tablet (below xl): two compact rows ── */}
          <div className="xl:hidden">
            {/* row 1: quick links — swipe sideways; right edge fades to hint there's more */}
            <QuickLinks
              className="su-no-scrollbar flex h-9 items-center gap-5 overflow-x-auto px-4 sm:justify-center
                         [mask-image:linear-gradient(to_right,black_85%,transparent)] sm:[mask-image:none]"
              itemClass="text-[12px]"
            />

            {/* row 2: helpline (when passed) on the left, 360° + notices on the right */}
            <div className="flex h-11 items-center justify-between gap-2 border-t border-white/10 px-3 sm:px-4">
              {helpline && (
                <a
                  href={helpline.tel}
                  aria-label={`${helpline.sublabel || "Admission Helpline"}: ${helpline.label}`}
                  className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] font-semibold text-white ring-1 ring-white/15 transition hover:bg-[#C8102E]"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#E3C567]" />
                  <span className="truncate">{helpline.label}</span>
                </a>
              )}
              {/* <HighlightLinks /> */}
              <div className="flex items-center gap-1">
                <Tour360Link />
                <NoticeBell count={unseenCount} onClick={openNotices} />
              </div>
            </div>
          </div>
        </div>
      )}

      {isNoticeOpen && <NoticeModal onClose={closeNotices} />}
    </>
  );
}

export default TopBar;