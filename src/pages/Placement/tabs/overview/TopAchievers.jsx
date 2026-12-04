import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import topAchievers from "./data/topAchievers";
import PlacementBackground from "../../PlacementBackground";

/* ─────────────────────────────────────────────────────────────
   SECTION BACKGROUND — change this one line to restyle the section.
   Examples:
     "bg-white dark:bg-gray-950"
     "bg-[#f7f4ef] dark:bg-gray-950"
     "bg-[#0B192C] text-white"            (dark navy band)
   ───────────────────────────────────────────────────────────── */
const SECTION_BG =
  "bg-gradient-to-b from-[#fff4f4] via-white to-[#fff4f4] dark:from-gray-950 dark:via-gray-900 dark:to-gray-950";

/* Full photo, no background panel behind it, smaller and centred at the top of the card. */
const Photo = ({ src, name, size = "sm" }) => {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Change these two values to make the photos bigger or smaller
  const sizes = {
    lg: "max-w-[200px] sm:max-w-[220px]",
    sm: "max-w-[130px] sm:max-w-[150px]",
  };

  return (
    <div className={`relative mx-auto aspect-square w-full ${sizes[size]}`}>
      {failed || !src ? (
        <span className="absolute inset-0 grid place-items-center rounded-2xl bg-red-600 text-3xl font-bold text-white">
          {initials}
        </span>
      ) : (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
};

const Package = ({ value, big }) => (
  <p className="leading-none">
    <span
      className={`font-extrabold tracking-tight text-red-600 dark:text-red-400 ${
        big ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"
      }`}
    >
      {value}
    </span>
    <span className="ml-1 text-sm font-bold text-gray-500 dark:text-gray-400">
      LPA
    </span>
  </p>
);

const TopAchievers = () => {
  const reduce = useReducedMotion();

  const sorted = [...topAchievers].sort(
    (a, b) => Number(b.package) - Number(a.package)
  );
  const featured = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  const fadeUp = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.45, delay },
  });

  return (
    /*
      FULL-WIDTH (full-bleed) SECTION
      The section sits inside the page's centred container, so
      `w-screen` + `left-1/2 -translate-x-1/2` stretches it from the
      left edge of the screen to the right edge. The content inside
      stays centred by the max-w-7xl wrapper below.
    */
    <section
      className={`relative left-1/2 w-screen -translate-x-1/2 !my-0 overflow-hidden py-14 transition-colors sm:py-20 ${SECTION_BG}`}
    >
      {/* Animated placement background (behind the content) */}
      <PlacementBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold text-red-600 dark:text-red-400">
            Great placements, greater tomorrow
          </span>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white md:text-4xl lg:text-5xl">
            Our Top Achievers
          </h3>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-red-600" />
        </div>

        {/* Top 3 – large cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s, i) => (
            <motion.article
              key={s.name}
              {...fadeUp(i * 0.1)}
              className={`flex flex-col items-center rounded-3xl border border-gray-200 bg-white p-5 pt-6 text-center shadow-sm
                dark:border-gray-800 dark:bg-gray-900
                ${i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:w-full" : ""}`}
            >
              <Photo src={s.image} name={s.name} size="lg" />

              <div className="mt-4">
                <Package value={s.package} big />
              </div>
              <h4 className="mt-3 text-lg font-bold text-gray-900 dark:text-white">
                {s.name}
              </h4>
              <p
                className="mt-0.5 line-clamp-2 !text-center text-sm leading-snug text-gray-600 dark:text-gray-400"
                title={s.company}
              >
                {s.company}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Everyone else – smaller cards */}
        {rest.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {rest.map((s, i) => (
              <motion.article
                key={s.name}
                {...fadeUp(0.3 + i * 0.04)}
                className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-sm
                  transition-colors hover:border-red-300
                  dark:border-gray-800 dark:bg-gray-900 dark:hover:border-red-800"
              >
                <Photo src={s.image} name={s.name} size="sm" />

                <div className="mt-3">
                  <Package value={s.package} />
                </div>
                <h4 className="mt-2 w-full truncate text-sm font-bold text-gray-900 dark:text-white sm:text-base">
                  {s.name}
                </h4>
                <p
                  className="mt-0.5 line-clamp-2 !text-center text-xs leading-snug text-gray-600 dark:text-gray-400 sm:text-sm"
                  title={s.company}
                >
                  {s.company}
                </p>
              </motion.article>
            ))}
          </div>
        )}

        <p className="mt-10 text-center text-sm font-semibold text-red-600 dark:text-red-400">
          And many more placed every year
        </p>
      </div>
    </section>
  );
};

export default TopAchievers;