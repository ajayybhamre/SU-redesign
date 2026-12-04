import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import placedGlobally from "../placedGloballyData";

const AUTOPLAY_MS = 5000;
const SPRING = { type: "spring", stiffness: 140, damping: 22, mass: 0.9 };

/* Shortest signed distance from the active slide, wrapped around the list
   (so with 5 slides the offsets are always -2, -1, 0, 1, 2). */
function wrapOffset(index, active, total) {
  let d = index - active;
  const half = total / 2;
  if (d > half) d -= total;
  if (d < -half) d += total;
  return d;
}

/* Sizes and positions for every slot, worked out from the stage width. */
function useLayout(stageRef) {
  const [width, setWidth] = useState(1100);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const update = () => setWidth(el.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [stageRef]);

  const mobile = width < 640;
  const cardW = mobile ? Math.round(width * 0.76) : Math.min(Math.round(width * 0.66), 880);
  const cardH = mobile ? 500 : 380;
  const gap = mobile ? 8 : 16;

  const slot = (d) => {
    const abs = Math.abs(d);
    if (abs === 0) return { w: cardW, h: cardH, x: 0, opacity: 1, z: 30 };
    const w1 = mobile ? 34 : 88;
    const h1 = mobile ? 300 : 212;
    if (abs === 1) {
      return {
        w: w1,
        h: h1,
        x: Math.sign(d) * (cardW / 2 + gap + w1 / 2),
        opacity: 1,
        z: 20,
      };
    }
    const w2 = mobile ? 0 : 58;
    const h2 = mobile ? 0 : 132;
    return {
      w: w2,
      h: h2,
      x: Math.sign(d) * (cardW / 2 + gap + w1 + gap + w2 / 2),
      opacity: mobile ? 0 : 1,
      z: 10,
    };
  };

  return { slot, cardW, cardH, mobile };
}

export default function PlacedGloballySlider() {
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const total = placedGlobally.length;

  const [{ from, to: active }, setPos] = useState({ from: 0, to: 0 });
  const [paused, setPaused] = useState(false);

  const { slot, cardW, cardH, mobile } = useLayout(stageRef);

  const go = useCallback(
    (n) => setPos((p) => ({ from: p.to, to: ((n % total) + total) % total })),
    [total],
  );
  const next = useCallback(() => setPos((p) => ({ from: p.to, to: (p.to + 1) % total })), [total]);
  const prev = useCallback(() => setPos((p) => ({ from: p.to, to: (p.to - 1 + total) % total })), [total]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const offsets = placedGlobally.map((_, i) => wrapOffset(i, active, total));

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our students placed globally"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-3xl"
    >
      {/* ---------- stage ---------- */}
      <motion.div
        ref={stageRef}
        className="relative mx-auto w-full max-w-[1280px] touch-pan-y"
        style={{ height: cardH + 40 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        dragSnapToOrigin
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) next();
          else if (info.offset.x > 60) prev();
        }}
      >
        {placedGlobally.map((p, i) => {
          const d = offsets[i];
          const isActive = d === 0;
          const s = slot(d);
          // a slide that wraps round the back jumps instead of flying across the stage
          const wrapped = Math.abs(d - wrapOffset(i, from, total)) > 2;

          return (
            <motion.div
              key={p.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${total}`}
              aria-hidden={!isActive}
              initial={false}
              animate={{
                x: s.x - s.w / 2,
                y: -s.h / 2,
                width: s.w,
                height: s.h,
                opacity: s.opacity,
              }}
              transition={reduce || wrapped ? { duration: 0 } : SPRING}
              style={{ zIndex: s.z, left: "50%", top: "50%" }}
              onClick={() => !isActive && go(i)}
              className={`bg-white-keep absolute overflow-hidden bg-white p-1.5 shadow-[0_20px_60px_-15px_rgba(11,25,44,0.45)] ring-1 ring-white/70 sm:p-2 ${
                isActive ? "rounded-[28px] sm:rounded-[32px]" : "cursor-pointer rounded-[22px] sm:rounded-[26px]"
              }`}
            >
              {/* thumbnail face — shown while the slide is a side preview */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: isActive ? 0 : 1 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-1.5 overflow-hidden rounded-[18px] sm:inset-2 sm:rounded-[22px]"
              >
                <img
                  src={p.image}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/40 to-transparent" />
              </motion.div>

              {/* full card face — fixed width so it never reflows while resizing */}
              <motion.div
                animate={{ opacity: isActive ? 1 : 0 }}
                transition={{ duration: 0.4, delay: isActive ? 0.15 : 0 }}
                style={{ width: cardW - (mobile ? 12 : 16), height: cardH - (mobile ? 12 : 16) }}
                className="relative flex flex-col overflow-hidden rounded-[22px] sm:grid sm:grid-cols-[1.05fr_1fr] sm:rounded-[26px]"
              >
                {/* text */}
                <div className="order-2 flex flex-1 flex-col justify-between bg-white-keep bg-white px-5 pb-5 pt-4 text-left sm:order-1 sm:px-9 sm:py-9">
                  <div>
                    <AnimatePresence mode="wait">
                      {isActive && (
                        <motion.div
                          key={p.id}
                          initial={reduce ? false : "hide"}
                          animate="show"
                          variants={{
                            hide: {},
                            show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
                          }}
                        >
                          <motion.div
                            variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#C8102E]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E]"
                          >
                            <MapPin className="h-3 w-3" /> Placed globally
                          </motion.div>
                          <motion.h4
                            variants={{ hide: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                            className="mt-3 text-[26px] font-extrabold leading-[1.1] tracking-tight text-[#0B192C] sm:mt-4 sm:text-[34px]"
                          >
                            Now building a career in{" "}
                            <span className="text-[#C8102E]">{p.location}</span>
                          </motion.h4>
                          <motion.p
                            variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                            className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-[17px]"
                          >
                            {p.role}, and proud to be a Sandip University alumnus.
                          </motion.p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 flex items-center gap-3 sm:mt-0">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0B192C] text-sm font-extrabold text-white bg-white-keep">
                      {p.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-bold text-slate-900">{p.name}</span>
                      <span className="block truncate text-[13px] text-slate-500">{p.role}</span>
                    </span>
                  </div>
                </div>

                {/* photo */}
                <div className="relative order-1 h-[220px] shrink-0 overflow-hidden rounded-[18px] bg-slate-200 sm:order-2 sm:h-auto sm:rounded-[22px]">
                  <motion.img
                    src={p.image}
                    alt={p.name}
                    draggable={false}
                    loading="lazy"
                    animate={isActive && !reduce ? { scale: [1, 1.08] } : { scale: 1 }}
                    transition={
                      isActive && !reduce ? { duration: AUTOPLAY_MS / 1000 + 1, ease: "linear" } : { duration: 0.3 }
                    }
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <div className="text-lg font-extrabold leading-tight sm:text-xl">{p.name}</div>
                    <div className="mt-0.5 flex items-center gap-1 text-[13px] text-white/85">
                      <MapPin className="h-3.5 w-3.5 text-[#FF8FA0]" />
                      {p.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* the progress dot below drives autoplay, so pausing it pauses the slider too */}
      <style>{`@keyframes su-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>

      {/* ---------- controls ---------- */}
      <div className="mt-6 flex items-center justify-center gap-4 sm:mt-8">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous student"
          className="bg-white-keep grid h-10 w-10 place-items-center rounded-full bg-white/80 text-[#0B192C] shadow-md backdrop-blur transition hover:scale-110 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Choose student">
          {placedGlobally.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`Show ${p.name}`}
                onClick={() => go(i)}
                className={`relative h-2 overflow-hidden rounded-full bg-[#0B192C]/25 transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] ${
                  on ? "w-12" : "w-2 hover:bg-[#0B192C]/50"
                }`}
              >
                {on && (
                  <span
                    key={active}
                    onAnimationEnd={next}
                    style={{
                      animation: reduce ? "none" : `su-progress ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-[#C8102E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next student"
          className="bg-white-keep grid h-10 w-10 place-items-center rounded-full bg-white/80 text-[#0B192C] shadow-md backdrop-blur transition hover:scale-110 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
