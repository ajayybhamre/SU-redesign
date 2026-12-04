import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/*
  Hanging notice board.
  - The notice hangs on two long strings that come down from the top of the
    section through the white space, and sways gently.
  - On every change the top notice flips up and over (like a wall calendar page),
    the next one is revealed underneath, and the whole board swings and settles.
  - The photo zooms in (or out, on alternate notices) while each notice is showing.
  - A bar under the board fills up to show when the next notice is coming.
  - Hover or keyboard focus pauses the rotation.

  notices: [{ title, text, image?, tag?, link?, linkLabel? }]
    image : imported image or a URL the browser can load
    tag   : short label with a pulsing dot, e.g. "New" or "Open now"
    link  : "/internal-path" opens with the router, "https://..." opens in a new tab
*/

const DEFAULT_INTERVAL = 2000;

// Where the strings meet the card, as % of the card width.
const STRING_LEFT = 18;
const STRING_RIGHT = 82;
// How far the rings sit below the card's top edge, in px.
const RING_INSET = 14;
// The swing pivots high above the card, where the strings are tied.
const PIVOT = "50% -420px";

const CARD_FRAME =
  "absolute inset-0 overflow-hidden rounded-[1.5rem] border-4 border-white bg-[var(--brand-navy)] shadow-[0_28px_50px_-18px_rgba(12,24,60,0.55)] dark:border-[var(--surface-raised)]";

// The old page flips up over the top edge; the new page is already underneath.
const pageVariants = {
  enter: { opacity: 0.5, zIndex: 1 },
  center: { opacity: 1, rotateX: 0, zIndex: 1, transition: { duration: 0.35 } },
  exit: {
    rotateX: 105,
    opacity: [1, 1, 0],
    zIndex: 2,
    transition: { duration: 0.6, ease: [0.45, 0, 0.7, 0.2] },
  },
};

// Content on the new page appears one piece at a time.
const contentVariants = {
  enter: {},
  center: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
  exit: {},
};
const itemVariants = {
  enter: { opacity: 0, y: -12 },
  center: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  exit: { opacity: 1 },
};

// Reduced motion: a plain fade, no movement.
const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, zIndex: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, zIndex: 2, transition: { duration: 0.25 } },
};

function NoticeLink({ notice }) {
  const label = notice.linkLabel || "Read more";
  const className =
    "group/btn inline-flex items-center gap-2 rounded-full bg-[var(--brand-red-600)] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-black/30 transition-colors hover:bg-white hover:text-[var(--brand-navy)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  const icon = <ArrowUpRight size={16} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />;

  if (notice.link.startsWith("/")) {
    return (
      <Link to={notice.link} className={className}>
        {label}
        {icon}
      </Link>
    );
  }
  return (
    <a href={notice.link} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
      {icon}
    </a>
  );
}

function NoticeCard({ notice, number, index, paused, zoomSeconds, reduceMotion, onImageError }) {
  const item = reduceMotion ? undefined : itemVariants;
  const zoomIn = index % 2 === 0;

  return (
    <motion.article
      className={CARD_FRAME}
      style={{ transformOrigin: "50% 0%", backfaceVisibility: "hidden" }}
      variants={reduceMotion ? fadeVariants : pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      {notice.image && (
        <>
          <motion.img
            src={notice.image}
            alt=""
            onError={onImageError}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: zoomIn ? 1 : 1.15 }}
            animate={reduceMotion || paused ? undefined : { scale: zoomIn ? 1.15 : 1 }}
            transition={{ duration: zoomSeconds, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-bl from-black/30 via-transparent to-transparent" />
        </>
      )}

      <motion.div
        variants={reduceMotion ? undefined : contentVariants}
        className="relative flex h-full flex-col justify-between p-5 pt-8 text-white md:p-6 md:pt-9"
      >
        {/* Top row: tag on the left, number + title on the right */}
        <div className="flex items-start justify-between gap-4">
          {notice.tag ? (
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/40 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand-red-600)] opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand-red-600)]" />
              </span>
              {notice.tag}
            </motion.span>
          ) : (
            <span />
          )}

          <div className="max-w-[70%] rounded-2xl bg-[var(--brand-navy)]/55 ring-1 ring-white/15 backdrop-blur-md px-4 py-3 text-right">
            <motion.div
              variants={item}
              className="font-[var(--font-display)] text-5xl font-bold leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] md:text-6xl"
            >
              <span className="text-[var(--brand-red-600)]">*</span>
              {number}
            </motion.div>
            <motion.h3
              variants={item}
              className="mt-1.5 font-[var(--font-display)] text-lg font-bold leading-snug md:text-xl"
            >
              {notice.title}
            </motion.h3>
          </div>
        </div>

        {/* Bottom: body text and button (text-left overrides any site-wide justify on <p>) */}
        <div className="max-w-[80%] rounded-2xl bg-[var(--brand-navy)]/55 ring-1 ring-white/15 backdrop-blur-md px-4 py-3 text-left md:max-w-[75%]">
          {notice.text && (
            <motion.p
              variants={item}
              className="!text-left text-sm font-medium leading-6 text-white/95 md:text-[15px]"
            >
              {notice.text}
            </motion.p>
          )}
          {notice.link && (
            <motion.div variants={item} className="mt-3">
              <NoticeLink notice={notice} />
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.article>
  );
}

// One hanging string with a metal ring where it goes through the card.
// On large screens the string runs up through the white space to the top of the
// section (the section clips it there); on small screens it is short, with a hook.
function HangingString({ left }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute top-[-56px] z-20 h-[70px] w-[2px] -translate-x-1/2 bg-gradient-to-b from-[var(--ink-muted)]/40 to-[var(--ink-muted)] lg:top-[-900px] lg:h-[914px] lg:from-[var(--line)]"
        style={{ left: `${left}%` }}
      />
      {/* Hook at the top of the short string (small screens only) */}
      <span
        aria-hidden="true"
        className="absolute top-[-60px] z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[var(--ink-muted)] lg:hidden"
        style={{ left: `${left}%` }}
      />
      <span
        aria-hidden="true"
        className="absolute z-30 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#9aa3ad] bg-[var(--surface)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)]"
        style={{ left: `${left}%`, top: RING_INSET }}
      />
    </>
  );
}

export default function NoticeStack({ notices = [], interval = DEFAULT_INTERVAL }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const reduceMotion = useReducedMotion();
  const swing = useAnimationControls();
  const count = notices.length;

  const goTo = useCallback((i) => {
    setActive(i);
    setCycle((c) => c + 1);
  }, []);
  const next = useCallback(() => goTo((active + 1) % count), [active, count, goTo]);

  // Auto-rotate; the timer restarts after every change and stops while paused.
  useEffect(() => {
    if (count < 2 || paused) return undefined;
    const id = setTimeout(next, interval);
    return () => clearTimeout(id);
  }, [count, paused, interval, next, cycle]);

  // Keep the index valid if the list changes (e.g. switching schools).
  useEffect(() => {
    if (active >= count) setActive(0);
  }, [active, count]);

  // The board swings when a page flips, settles, then keeps a gentle sway.
  useEffect(() => {
    if (reduceMotion) return undefined;
    let cancelled = false;
    (async () => {
      await swing.start({
        rotate: [0, -1.8, 1.3, -0.8, 0.45, -0.2, 0],
        transition: { duration: 1.3, ease: "easeOut" },
      });
      if (!cancelled) {
        swing.start({
          rotate: [0, 0.35, 0, -0.35, 0],
          transition: { duration: 3.2, ease: "easeInOut", repeat: Infinity },
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [active, reduceMotion, swing]);

  // Preload every image so the next page is ready before it is revealed.
  useEffect(() => {
    notices.forEach((n) => {
      if (n.image) {
        const img = new Image();
        img.src = n.image;
      }
    });
  }, [notices]);

  if (!count) return null;
  const notice = notices[active] || notices[0];
  const number = String(active + 1).padStart(2, "0");

  return (
    <div
      className="relative px-3 pb-2 pt-16 lg:pt-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Notices"
    >
      <style>{`
        @keyframes notice-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>

      {/* Everything swings around a point high above, where the strings are tied */}
      <motion.div animate={swing} style={{ transformOrigin: PIVOT }} className="relative">
        <HangingString left={STRING_LEFT} />
        <HangingString left={STRING_RIGHT} />

        {/* The pages */}
        <div className="relative aspect-[2/1] w-full [perspective:1400px]">
          <AnimatePresence initial={false}>
            <NoticeCard
              key={active}
              notice={notice}
              number={number}
              index={active}
              paused={paused}
              zoomSeconds={interval / 1000 + 0.5}
              reduceMotion={reduceMotion}
              onImageError={() => console.warn(`Notice image not found: ${notice.image}`)}
            />
          </AnimatePresence>
        </div>
      </motion.div>

      {/* One segment per notice; the current one fills up until the next page flips */}
      {count > 1 && (
        <div className="mx-auto mt-8 flex max-w-xs items-center gap-2">
          {notices.map((n, i) => {
            const isActive = i === active;
            return (
              <button
                key={n.title + i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show notice ${i + 1}: ${n.title}`}
                aria-current={isActive}
                className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--line)] transition-colors hover:bg-[var(--ink-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-red-600)]"
              >
                {i < active && <span className="absolute inset-0 bg-[var(--brand-red-600)]/40" />}
                {isActive && (
                  <span
                    key={cycle}
                    className="absolute inset-0 origin-left bg-[var(--brand-red-600)]"
                    style={
                      reduceMotion
                        ? undefined
                        : {
                            animation: `notice-progress ${interval}ms linear forwards`,
                            animationPlayState: paused ? "paused" : "running",
                          }
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}