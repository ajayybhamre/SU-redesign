import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiChevronLeft, HiChevronRight, HiHome } from "react-icons/hi2";

/*
  Page hero — SPLIT layout, image-focused:
    left  : navy panel with breadcrumb, badge, title, description (≈ 40%)
    right : large image slider (≈ 60%) with
              - wipe-reveal transition + slow zoom
              - vertical thumbnail rail (click to jump)
              - "Up next" preview card floating over the seam
              - big counter + arrows
  Phones / tablets: text first, then a rounded image card with a thumbnail row.

  Props (same as before, so existing pages keep working):
    - badge, title, description
    - currentPage  → last breadcrumb item (used when `trail` isn't given)
    - trail        → [{ label: "Home", to: "/" }, { label: "Placements" }]
    - images       → array of images (slider) · image → single image
    - interval     → milliseconds per slide (default 5000)
    neither images nor image → DEFAULT_IMAGES below
*/

/* DEFAULT SLIDES — files in public/images/... (path starts with "/images/...") */
const DEFAULT_IMAGES = [
  "/images/home/about-1.jpg",
  "/images/home/about-2.jpg",
];

/* Space for the header (TopBar + Navbar sit on top of this hero) — same values as the home Hero */
const HEADER_SPACE = "pt-52 md:pt-64 xl:pt-56 min-[1530px]:pt-44";

const REVEAL_MS = 1100; // how long the wipe between images takes

const pad = (n) => String(n).padStart(2, "0");

export default function Breadcrumb1({
  badge,
  title,
  description,
  currentPage,
  image,
  images,
  interval = 5000,
  trail,
}) {
  const slides = (images?.length ? images : image ? [image] : DEFAULT_IMAGES).filter(Boolean);
  const count = slides.length;
  const hasSlider = count > 1;
  const slidesKey = slides.join("|");

  // `prev` stays visible underneath while the new image wipes in over it
  const [{ active, prev }, setSlide] = useState({ active: 0, prev: null });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setSlide({ active: 0, prev: null });
  }, [slidesKey]);

  const go = (step) => setSlide((s) => ({ prev: s.active, active: (s.active + step + count) % count }));
  const jump = (i) => setSlide((s) => (i === s.active ? s : { prev: s.active, active: i }));

  const next = (active + 1) % count;
  const crumbs = trail?.length ? trail : [{ label: "Home", to: "/" }, { label: currentPage }];

  const pauseHandlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  };

  /* Progress fill that moves to the next image when it's full (one per layout).
     Plain functions (not components) so they don't remount when `paused` changes. */
  const progressFill = (className = "") => (
    <span
      key={`p-${active}`}
      className={`bc-progress absolute inset-y-0 left-0 ${className}`}
      style={{ animationDuration: `${interval}ms`, animationPlayState: paused ? "paused" : "running" }}
      onAnimationEnd={() => go(1)}
    />
  );

  /* The images themselves: previous one underneath, current one wiping in on top */
  const slideLayers = (
    <div className="absolute inset-0 overflow-hidden bg-[#0B192C]" aria-hidden="true">
      {[prev, active]
        .filter((i, pos, arr) => i !== null && arr.indexOf(i) === pos)
        .map((i) => {
          const isActive = i === active;
          return (
            <div
              key={`${i}-${isActive ? `on-${active}-${prev}` : "under"}`}
              className={`absolute inset-0 ${isActive ? "z-10" : "z-0"} ${isActive && prev !== null ? "bc-reveal" : ""}`}
            >
              <div
                className={`absolute inset-0 bg-cover bg-center ${isActive ? "bc-zoom" : "scale-[1.07]"}`}
                style={{ backgroundImage: `url(${slides[i]})` }}
              />
            </div>
          );
        })}
      <div className="absolute inset-x-0 top-0 z-20 h-44 bg-gradient-to-b from-black/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );

  const arrowButtons = (size = "h-11 w-11") => (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous image"
        className={`grid ${size} cursor-pointer place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur-md transition hover:bg-white hover:text-[#0B192C] focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
      >
        <HiChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next image"
        className={`grid ${size} cursor-pointer place-items-center rounded-full bg-white text-[#0B192C] shadow-lg transition hover:bg-[#C8102E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
      >
        <HiChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );

  const counter = (big = false) => (
    <p className="font-[var(--font-display)] tabular-nums text-white" aria-live="polite">
      <span className={big ? "text-4xl font-bold" : "text-xl font-bold"}>{pad(active + 1)}</span>
      <span className={big ? "text-base text-white/60" : "text-sm text-white/60"}> / {pad(count)}</span>
    </p>
  );

  return (
    <section className="relative isolate overflow-hidden bg-[#0B192C] text-white lg:grid lg:min-h-[85vh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <style>{`
        @keyframes bc-zoom     { from { transform: scale(1); } to { transform: scale(1.07); } }
        @keyframes bc-reveal   { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0 0 0 0); } }
        @keyframes bc-progress { from { width: 0%; } to { width: 100%; } }
        @keyframes bc-rise     { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        .bc-zoom     { animation: bc-zoom ${interval + REVEAL_MS}ms ease-out forwards; }
        .bc-reveal   { animation: bc-reveal ${REVEAL_MS}ms cubic-bezier(.77,0,.18,1) both; }
        .bc-progress { animation-name: bc-progress; animation-timing-function: linear; animation-fill-mode: forwards; }
        .bc-rise     { animation: bc-rise 0.7s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .bc-zoom, .bc-reveal, .bc-rise, .bc-progress { animation: none; }
        }
      `}</style>

      {/* preload every image so the wipe never shows a blank frame */}
      <div className="hidden" aria-hidden="true">
        {slides.map((src) => (
          <img key={`pre-${src}`} src={src} alt="" />
        ))}
      </div>

      {/* ══════════ LEFT: text panel ══════════ */}
      <div className={`relative z-10 flex items-center pb-12 lg:pb-24 ${HEADER_SPACE}`}>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.07]"
          style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
        <div aria-hidden="true" className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-[#C8102E]/20 blur-3xl" />

        <div className="w-full pl-6 pr-6 min-[426px]:pl-20 sm:pr-8 lg:ml-auto lg:max-w-[600px] lg:pr-16 2xl:pl-8">
          <nav aria-label="Breadcrumb" className="bc-rise">
            <ol className="inline-flex flex-wrap items-center gap-y-1 rounded-full bg-white/[0.06] px-4 py-1.5 text-[13px] text-white/70 ring-1 ring-white/15">
              {crumbs.map((item, index) => (
                <li key={`${index}-${item.label}`} className="flex items-center">
                  {index > 0 && <HiChevronRight className="mx-1.5 h-3.5 w-3.5 shrink-0 text-white/40" aria-hidden="true" />}
                  {item.to ? (
                    <Link to={item.to} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                      {index === 0 && item.to === "/" && <HiHome className="h-3.5 w-3.5" aria-hidden="true" />}
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-white" aria-current="page">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {badge && (
            <p
              className="bc-rise mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F87171]"
              style={{ animationDelay: "80ms" }}
            >
              <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-[#E11D2E]" />
              {badge}
            </p>
          )}

          <h1
            className="bc-rise mt-4 font-[var(--font-display)] text-4xl font-bold leading-[1.05] text-white sm:text-5xl xl:text-[56px]"
            style={{ animationDelay: "160ms" }}
          >
            {title}
          </h1>

          {description && (
            <p
              className="bc-rise mt-5 max-w-xl text-base leading-7 text-white/70 md:text-lg md:leading-8"
              style={{ animationDelay: "240ms" }}
            >
              {description}
            </p>
          )}
        </div>
      </div>

      {/* ══════════ RIGHT (desktop): big image panel ══════════ */}
      <div className="relative hidden lg:block" {...pauseHandlers}>
        {/* red accent strip along the slanted edge */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#C8102E] [clip-path:polygon(7%_0,10%_0,2.5%_100%,0_100%)]" />

        {/* image, cut on a slant */}
        <div className="absolute inset-0 [clip-path:polygon(11%_0,100%_0,100%_100%,3.5%_100%)]">{slideLayers}</div>

        {hasSlider && (
          <>
            {/* vertical thumbnail rail */}
            <div
              role="tablist"
              aria-label="Images"
              className="absolute right-6 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3 xl:right-10"
            >
              {slides.map((src, i) => (
                <button
                  key={`rail-${src}-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Show image ${i + 1} of ${count}`}
                  onClick={() => jump(i)}
                  className={`relative h-14 w-20 cursor-pointer overflow-hidden rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white xl:h-16 xl:w-24 ${
                    i === active
                      ? "scale-110 opacity-100 shadow-2xl shadow-black/50 ring-2 ring-white"
                      : "opacity-60 ring-1 ring-white/30 hover:opacity-100"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            {/* counter + arrows */}
            <div className="absolute bottom-8 right-6 z-30 flex items-center gap-6 xl:right-10">
              {counter(true)}
              {arrowButtons()}
            </div>

            {/* "Up next" card floating over the seam — its bar is the slideshow timer */}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={`Next image, ${next + 1} of ${count}`}
              className="group absolute bottom-10 left-0 z-30 w-60 -translate-x-1/3 cursor-pointer overflow-hidden rounded-2xl bg-white text-left shadow-2xl shadow-black/50 ring-1 ring-black/5 transition hover:-translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70 xl:w-64"
            >
              <span className="relative block h-28 overflow-hidden xl:h-32">
                <img
                  key={`next-${next}`}
                  src={slides[next]}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[11px] font-bold uppercase tracking-widest text-white">
                  Up next · {pad(next + 1)}
                </span>
              </span>
              <span className="relative block h-1 bg-gray-200">
                {progressFill("bg-[#C8102E]")}
              </span>
            </button>
          </>
        )}
      </div>

      {/* ══════════ BELOW (phones / tablets): image card + thumbnails ══════════ */}
      <div className="px-6 pb-12 min-[426px]:pl-20 sm:pr-8 lg:hidden" {...pauseHandlers}>
        <div className="relative h-72 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 sm:h-96 md:h-[440px]">
          {slideLayers}
          {hasSlider && (
            <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between p-4 sm:p-5">
              {counter()}
              {arrowButtons("h-10 w-10")}
            </div>
          )}
        </div>

        {hasSlider && (
          <div role="tablist" aria-label="Images" className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {slides.map((src, i) => (
              <button
                key={`row-${src}-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show image ${i + 1} of ${count}`}
                onClick={() => jump(i)}
                className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-16 sm:w-24 ${
                  i === active ? "opacity-100 ring-2 ring-white" : "opacity-55 ring-1 ring-white/20"
                }`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
                {/* the active thumbnail's bar is the slideshow timer on small screens */}
                {i === active && (
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-black/40">
                    {progressFill("bg-white")}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}