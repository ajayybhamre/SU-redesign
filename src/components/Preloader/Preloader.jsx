import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import logo from "../../assets/images/logo-dark.webp";

/* ─────────────────────────────────────────────────────────────
   Preloader
   On load:  logo wipes in from left → rings pulse behind it →
             red bar sweeps under it → tagline fades up.
   On exit:  content fades, then a cream curtain slides up revealing a
             red curtain, which slides up too, revealing the site.
   ───────────────────────────────────────────────────────────── */

const EASE = [0.76, 0, 0.24, 1];
const TAGLINE = "NAAC A Grade · Nashik";

// The loader stays on screen at least this long (ms), even if the site
// loads faster, so the whole animation can play. 2600 ≈ 2.6 seconds.
const MIN_DURATION = 7000;

export default function Preloader({ loading }) {
  const reduce = useReducedMotion();
  const startedAt = useRef(Date.now());
  const [show, setShow] = useState(true);

  // hide only when BOTH: the site has loaded AND the minimum time has passed
  useEffect(() => {
    if (loading) {
      setShow(true);
      return undefined;
    }
    const minTime = reduce ? 800 : MIN_DURATION;
    const remaining = Math.max(0, minTime - (Date.now() - startedAt.current));
    const t = setTimeout(() => setShow(false), remaining);
    return () => clearTimeout(t);
  }, [loading, reduce]);

  // stop the page scrolling behind the loader
  useEffect(() => {
    if (!show) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9999] overflow-hidden"
          initial="initial"
          animate="animate"
          exit="exit"
          // parent waits for the curtains to finish before unmounting
          variants={{ exit: { transition: { duration: reduce ? 0.3 : 1.3 } } }}
          aria-busy="true"
          aria-label="Loading Sandip University"
        >
          {/* red curtain (underneath) */}
          <motion.div
            className="absolute inset-0 bg-[#C8102E]"
            variants={{
              exit: reduce
                ? { opacity: 0, transition: { duration: 0.3 } }
                : { y: "-100%", transition: { duration: 0.8, ease: EASE, delay: 0.45 } },
            }}
          />

          {/* cream curtain (on top) */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-[#FAF8F5]"
            variants={{
              exit: reduce
                ? { opacity: 0, transition: { duration: 0.3 } }
                : { y: "-100%", transition: { duration: 0.8, ease: EASE, delay: 0.25 } },
            }}
          >
            {/* soft dotted background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage: "radial-gradient(#C8102E22 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* content */}
            <motion.div
              className="relative flex flex-col items-center px-6"
              variants={{
                exit: { opacity: 0, y: -24, transition: { duration: 0.3, ease: "easeIn" } },
              }}
            >
              {/* pulsing rings behind the logo */}
              {!reduce &&
                [0, 0.6, 1.2].map((d) => (
                  <motion.span
                    key={d}
                    aria-hidden="true"
                    className="absolute left-1/2 top-[38%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C8102E]/30"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: [0.6, 2.2], opacity: [0.6, 0] }}
                    transition={{ duration: 1.8, delay: 0.6 + d, repeat: Infinity, ease: "easeOut" }}
                  />
                ))}

              {/* logo — wipes in from the left */}
              <motion.img
                src={logo}
                alt="Sandip University"
                className="relative w-48 sm:w-60"
                variants={{
                  initial: reduce
                    ? { opacity: 0 }
                    : { clipPath: "inset(0 100% 0 0)", scale: 0.94, opacity: 1 },
                  animate: {
                    clipPath: "inset(0 0% 0 0)",
                    scale: 1,
                    opacity: 1,
                    transition: { duration: reduce ? 0.3 : 0.9, ease: EASE, delay: 0.15 },
                  },
                }}
              />

              {/* progress bar with a sweeping red shine */}
              <motion.div
                className="relative mt-8 h-[3px] w-44 overflow-hidden rounded-full bg-[#C8102E]/15 sm:w-56"
                variants={{
                  initial: { opacity: 0, scaleX: 0.4 },
                  animate: { opacity: 1, scaleX: 1, transition: { duration: 0.5, delay: 0.8 } },
                }}
              >
                <motion.span
                  className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-[#C8102E] to-transparent"
                  animate={reduce ? { x: "100%" } : { x: ["-120%", "320%"] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                />
              </motion.div>

              {/* tagline — letters rise in one by one */}
              <div className="mt-5 flex overflow-hidden text-[11px] font-bold uppercase tracking-[0.3em] text-slate-500 sm:text-xs">
                {TAGLINE.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    variants={{
                      initial: { y: "110%", opacity: 0 },
                      animate: {
                        y: "0%",
                        opacity: 1,
                        transition: { duration: 0.5, ease: EASE, delay: 1 + i * 0.025 },
                      },
                    }}
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}