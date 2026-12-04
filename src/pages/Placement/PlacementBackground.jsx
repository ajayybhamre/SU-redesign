import {
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineArrowTrendingUp,
  HiOutlineBuildingOffice2,
  HiOutlineCurrencyRupee,
  HiOutlineTrophy,
  HiOutlineDocumentCheck,
  HiOutlineUserGroup,
} from "react-icons/hi2";

/*
  Animated placement-themed background.
  - A "career growth" line that draws itself upward across the section,
    with a rising arrow at the end.
  - Floating placement icons (briefcase, offer letter, rupee, trophy …)
    that drift slowly up and down.
  Very low opacity, sits BEHIND the content, ignores clicks,
  and stops moving for users who prefer reduced motion.

  Usage (inside a section that has `relative overflow-hidden`):
    <PlacementBackground />
    <div className="relative z-10"> ...content... </div>
*/

// Icon positions (top / left in %), size and timing. Edit freely.
const FLOATERS = [
  { Icon: HiOutlineBriefcase,       top: "8%",  left: "6%",  size: 46, delay: "0s",   dur: "9s",  mobile: true },
  { Icon: HiOutlineCurrencyRupee,   top: "18%", left: "88%", size: 42, delay: "1.2s", dur: "10s", mobile: true },
  { Icon: HiOutlineAcademicCap,     top: "42%", left: "3%",  size: 52, delay: "2.4s", dur: "11s" },
  { Icon: HiOutlineTrophy,          top: "55%", left: "92%", size: 48, delay: "0.6s", dur: "9.5s" },
  { Icon: HiOutlineDocumentCheck,   top: "78%", left: "8%",  size: 40, delay: "1.8s", dur: "10.5s", mobile: true },
  { Icon: HiOutlineBuildingOffice2, top: "82%", left: "85%", size: 50, delay: "3s",   dur: "12s" },
  { Icon: HiOutlineUserGroup,       top: "30%", left: "15%", size: 34, delay: "4s",   dur: "13s" },
  { Icon: HiOutlineArrowTrendingUp, top: "68%", left: "78%", size: 36, delay: "2s",   dur: "8.5s" },
];

const Styles = () => (
  <style>{`
    @keyframes pb-float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50%      { transform: translateY(-18px) rotate(6deg); }
    }
    @keyframes pb-draw {
      0%   { stroke-dashoffset: 1600; opacity: 0; }
      10%  { opacity: 1; }
      60%  { stroke-dashoffset: 0; opacity: 1; }
      85%  { stroke-dashoffset: 0; opacity: 0; }
      100% { stroke-dashoffset: 0; opacity: 0; }
    }
    @keyframes pb-arrow {
      0%, 55% { opacity: 0; transform: translate(-6px, 6px); }
      62%     { opacity: 1; transform: translate(0, 0); }
      85%     { opacity: 0; }
      100%    { opacity: 0; }
    }
    @keyframes pb-rise {
      0%   { transform: translateY(0); opacity: 0; }
      15%  { opacity: 1; }
      100% { transform: translateY(-260px); opacity: 0; }
    }
    .pb-float { animation: pb-float var(--dur, 10s) ease-in-out var(--delay, 0s) infinite; }
    .pb-line  { stroke-dasharray: 1600; animation: pb-draw 9s ease-in-out infinite; }
    .pb-arrow { animation: pb-arrow 9s ease-in-out infinite; transform-box: fill-box; }
    .pb-rise  { animation: pb-rise var(--dur, 7s) linear var(--delay, 0s) infinite; }
    @media (prefers-reduced-motion: reduce) {
      .pb-float, .pb-line, .pb-arrow, .pb-rise { animation: none !important; }
      .pb-line { stroke-dashoffset: 0; }
      .pb-arrow { opacity: 1; }
    }
  `}</style>
);

// Small dots rising from the bottom, like bubbles / "levelling up"
const RISERS = [
  { left: "12%", delay: "0s",   dur: "7s" },
  { left: "27%", delay: "2.5s", dur: "8s" },
  { left: "45%", delay: "1s",   dur: "6.5s" },
  { left: "63%", delay: "3.5s", dur: "7.5s" },
  { left: "79%", delay: "1.8s", dur: "8.5s" },
  { left: "93%", delay: "4.2s", dur: "6s" },
];

export default function PlacementBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Styles />

      {/* Career growth line */}
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-[70%] w-full"
      >
        <defs>
          <linearGradient id="pb-grad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0" />
            <stop offset="35%" stopColor="#dc2626" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#E3C567" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <path
          className="pb-line"
          d="M0 560 L180 520 L320 540 L470 450 L610 470 L760 360 L900 390 L1050 260 L1190 280 L1330 140 L1420 90"
          fill="none"
          stroke="url(#pb-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="pb-arrow"
          d="M1388 82 L1424 88 L1412 122"
          fill="none"
          stroke="#E3C567"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Floating placement icons */}
      {FLOATERS.map(({ Icon, top, left, size, delay, dur, mobile }, i) => (
        <span
          key={i}
          className={`pb-float absolute text-red-600/[0.08] dark:text-red-400/[0.10] ${
            mobile ? "" : "hidden md:block"
          }`}
          style={{ top, left, "--delay": delay, "--dur": dur }}
        >
          <Icon style={{ width: size, height: size }} />
        </span>
      ))}

      {/* Rising dots */}
      {RISERS.map(({ left, delay, dur }, i) => (
        <span
          key={i}
          className="pb-rise absolute bottom-0 h-2 w-2 rounded-full bg-red-500/20 dark:bg-red-400/20"
          style={{ left, "--delay": delay, "--dur": dur }}
        />
      ))}
    </div>
  );
}