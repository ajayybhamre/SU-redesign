import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import SectionBg from "../../../components/Animated/SectionBg";
import SplitHeading from "../../../components/Animated/SplitHeading";
import { schools } from "../homeData";
import { schoolCountWord } from "../../../utils/schoolList";

const COUNT = schools.length;
const AUTOPLAY_MS = 3500;

// how many cards are visible for a given width
const getPerView = (w) => (w < 640 ? 1 : w < 1024 ? 2 : 3);
const pad = (n) => String(n).padStart(2, "0");

/* "Explore our schools" — auto-playing spotlight slider.
   Desktop shows 3 cards; the middle one is in the spotlight (full size),
   the side ones are slightly smaller and dimmed. Loops, pauses on hover, swipeable. */
export default function SchoolsRing() {
  const reduce = useReducedMotion();
  const wrap = useRef(null);
  const dragStart = useRef(null);
  const dragged = useRef(false); // true right after a swipe, so it doesn't count as a click

  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, COUNT - perView);
  const pages = maxIndex + 1;
  const spotlight = perView === 3 ? index + 1 : -1; // middle card on desktop

  // update cards-per-view on resize
  useEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const calc = () => setPerView(getPerView(el.clientWidth));
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // keep index valid when perView changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const next = useCallback(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), [maxIndex]);
  const prev = useCallback(() => setIndex((i) => (i <= 0 ? maxIndex : i - 1)), [maxIndex]);

  // autoplay
  useEffect(() => {
    if (paused || pages <= 1) return undefined;
    const t = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, pages, next, index]); // `index` restarts the timer after a manual move

  // swipe
  const onPointerDown = (e) => {
    dragStart.current = e.clientX;
    dragged.current = false;
  };
  const onPointerUp = (e) => {
    if (dragStart.current == null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(dx) > 8) dragged.current = true;
    if (dx < -40) next();
    else if (dx > 40) prev();
  };
  const onCardClick = (e) => {
    if (dragged.current) {
      e.preventDefault();
      dragged.current = false;
    }
  };

  const roundBtn =
    "grid h-10 w-10 sm:h-12 sm:w-12 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-md transition hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:border-white/15 dark:bg-white/5 dark:text-white";

  return (
    <section
      id="schools"
      className="relative overflow-hidden bg-white py-14 sm:py-20 dark:bg-[#0F0F13]"
    >
      {/* keyframes for the autoplay progress bar */}
      <style>{`@keyframes su-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      <SectionBg variants={["dots"]} />

      {/* ---------- heading ---------- */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-8 lg:px-12">
        <span
          data-aos="fade-down"
          className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#C8102E]"
        >
          Explore our schools
        </span>
        <SplitHeading
          variant="blur"
          className="mx-auto mt-3 max-w-3xl text-[30px] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.08]"
          parts={[
            { t: `${schoolCountWord} schools. ` },
            { t: "One place to grow.", className: "text-[#C8102E]" },
          ]}
        />
      </div>

      {/* ---------- slider ---------- */}
      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="relative z-10 mx-auto mt-8 w-full max-w-[1760px] px-3 sm:mt-10 sm:px-6 lg:px-8"
      >
        <div
          ref={wrap}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="overflow-hidden py-4 touch-pan-y select-none"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (dragStart.current = null)}
          aria-roledescription="carousel"
          aria-label="Our schools"
        >
          <div
            className="-mx-2 flex items-center"
            style={{
              transform: `translateX(-${(index * 100) / perView}%)`,
              transition: `transform ${reduce ? 300 : 800}ms cubic-bezier(.65,0,.35,1)`,
            }}
          >
            {schools.map((s, i) => {
              const visible = i >= index && i < index + perView;
              const isSpot = i === spotlight;
              const dimmed = perView === 3 && !isSpot;
              return (
                <div
                  key={s.code}
                  className="shrink-0 px-2"
                  style={{ width: `${100 / perView}%` }}
                  aria-hidden={visible ? undefined : true}
                >
                  <div
                    className={`transition-all duration-700 ease-out ${
                      dimmed ? "scale-[0.92] opacity-70 hover:scale-[0.95] hover:opacity-100" : "scale-100"
                    }`}
                  >
                    <Link
                      to={s.path}
                      draggable={false}
                      onClick={onCardClick}
                      tabIndex={visible ? 0 : -1}
                      aria-label={`Open School of ${s.name}`}
                      className={`group relative block h-[360px] overflow-hidden rounded-[28px] bg-slate-900 ring-1 ring-black/5 transition-shadow duration-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C8102E] sm:h-[420px] lg:h-[460px] ${
                        isSpot ? "shadow-[0_30px_60px_-25px_rgba(200,16,46,0.55)]" : ""
                      }`}
                    >
                      {/* photo */}
                      <img
                        src={s.image}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover brightness-[0.7] saturate-[0.75] transition-all duration-[1200ms] ease-out group-hover:scale-105 group-hover:brightness-[0.8]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B10]/85 via-[#0B0B10]/35 to-[#0B0B10]/30" />

                      {/* top row: count + arrow */}
                      <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                        <span className="rounded-full bg-black/35 px-3 py-1 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                          {pad(i + 1)} <span className="text-white/50">/ {pad(COUNT)}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#C8102E] shadow-lg transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#C8102E] group-hover:text-white"
                        >
                          <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} />
                        </span>
                      </div>

                      {/* red name plate */}
                      <div className="absolute inset-x-3 bottom-3 z-10 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#D8163A] via-[#C8102E] to-[#8F0A20] p-5 text-left text-white shadow-2xl shadow-black/40 sm:inset-x-4 sm:bottom-4 sm:p-6">
                        {/* outlined school-code watermark */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-6 -right-2 select-none text-[96px] font-black leading-none tracking-tighter text-transparent transition-transform duration-700 group-hover:-translate-x-4"
                          style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.22)" }}
                        >
                          {s.code}
                        </span>

                        {/* soft glow in the corner */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/15 blur-2xl"
                        />

                        <div className="relative">
                          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
                            <span className="h-px w-6 bg-white/70 transition-all duration-500 group-hover:w-10" />
                            School of
                          </div>

                          <h3 className="mt-2 line-clamp-2 text-[22px] font-extrabold leading-[1.15] tracking-tight drop-shadow-sm sm:text-[26px] lg:text-[30px]">
                            {s.name}
                          </h3>

                          {/* "Explore programs" — always visible on touch, slides open on desktop hover */}
                          <div className="max-h-24 opacity-100 transition-all duration-500 ease-out lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100">
                            <div className="mt-4 flex items-center justify-between border-t border-white/25 pt-4">
                              <span className="text-sm font-bold tracking-wide">Explore programs</span>
                              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-[#C8102E] transition-transform duration-300 group-hover:translate-x-1">
                                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------- controls ---------- */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:gap-5">
          <button type="button" onClick={prev} aria-label="Previous school" className={roundBtn}>
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`relative h-2 overflow-hidden rounded-full transition-all duration-500 ${
                  i === index
                    ? "w-10 sm:w-12 bg-[#C8102E]/20"
                    : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/25"
                }`}
              >
                {/* autoplay progress fill */}
                {i === index && (
                  <span
                    key={`${index}-${paused}`}
                    className="absolute inset-0 origin-left rounded-full bg-[#C8102E]"
                    style={{
                      animation: `su-progress ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            ))}
          </div>

          <button type="button" onClick={next} aria-label="Next school" className={roundBtn}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="text-center">
          <Link
            to="/schools"
            className="group mt-6 flex w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 rounded-xl bg-[#C8102E] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#C8102E]/25 transition hover:bg-[#A00C24]"
          >
            See all schools
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}