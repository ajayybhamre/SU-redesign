/* ─────────────────────────────────────────────────────────────
   Tour360Button — round "360°" virtual campus tour button.
   Sits next to <NoticeBell /> in the Navbar and matches its size.

   Props:
     href      — link to the 360° tour (default below — change it)
     className — colours for the round button. Default matches the
                 translucent dark-mode (moon) button in the Navbar.
   ───────────────────────────────────────────────────────────── */

const TOUR_360_HREF = "https://www.sandipuniversity.edu.in/360/"; // ← put your 360° tour link here

const TourStyles = () => (
  <style>{`
    /* orbit arrow spins around the "360°" text */
    @keyframes su-orbit-spin { to { transform: rotate(360deg); } }
    .su-orbit { animation: su-orbit-spin 3.5s linear infinite; transform-origin: 50% 50%; }
    .group:hover .su-orbit { animation-duration: 1.2s; }
    @media (prefers-reduced-motion: reduce) {
      .su-orbit { animation: none !important; }
    }
  `}</style>
);

export default function Tour360Button({
  href = TOUR_360_HREF,
  className = "bg-white/20 text-white backdrop-blur-md hover:bg-white/30",
}) {
  const external = /^https?:/.test(href);

  return (
    <>
      <TourStyles />
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        aria-label="360° virtual campus tour"
        className={`group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8264B]/60 ${className}`}
      >
        {/* spinning orbit ring with an arrow head */}
        <svg
          viewBox="0 0 44 44"
          className="su-orbit pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r="17"
            fill="none"
            stroke="#FF3B5C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="80 27"
          />
          {/* arrow head at the end of the arc */}
          <path d="M33.5 9.2 L36.6 13.6 L31.4 13.9 Z" fill="#FF3B5C" />
        </svg>

        {/* label */}
        <span className="relative text-[11px] font-extrabold leading-none tracking-tight">
          360°
        </span>

        {/* tooltip (desktop hover) */}
        <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0B192C] px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
          Campus Tour
        </span>
      </a>
    </>
  );
}