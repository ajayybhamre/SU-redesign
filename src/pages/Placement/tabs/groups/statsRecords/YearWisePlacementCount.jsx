import { motion, useReducedMotion } from "framer-motion";
import { HiOutlineTrophy, HiArrowTrendingUp } from "react-icons/hi2";

import yearWisePlacements from "./data/yearWisePlacements";

/* ─────────────────────────────────────────────────────────────
   SETTINGS
   - VALUE_KEY: which field of each data row to plot (your data uses `total`)
   - SUFFIX / DECIMALS: "" and 0 for counts (e.g. 245),
                        "%" and 2 for percentages (e.g. 24.00%)
   ───────────────────────────────────────────────────────────── */
const VALUE_KEY = "total";
const SUFFIX = "";
const DECIMALS = 0;

// Oldest year first (left → right), whatever order the data file has
const rows = [...yearWisePlacements]
  .sort((a, b) => a.year.localeCompare(b.year))
  .map((r) => ({ year: r.year, value: Number(r[VALUE_KEY]) || 0 }));

const fmt = (v) =>
  `${v.toLocaleString("en-IN", { minimumFractionDigits: DECIMALS, maximumFractionDigits: DECIMALS })}${SUFFIX}`;

/* Short label for the x-axis on small screens: "2023-2024" → "23-24" */
const shortYear = (year) => year.replace(/20(\d{2})/g, "$1");

/* A "nice" scale step (1, 2, 2.5, 5 × 10ⁿ) so the axis reads 0, 50, 100 … */
const niceStep = (max, count = 5) => {
  const raw = max / count || 1;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return nice * mag;
};

const YearWisePlacementCount = () => {
  const reduce = useReducedMotion();

  const max = Math.max(...rows.map((r) => r.value), 1);
  const step = niceStep(max);
  const top = Math.ceil(max / step) * step;
  const tickCount = Math.round(top / step);
  const ticks = Array.from({ length: tickCount + 1 }, (_, i) => top - i * step); // top … 0

  const first = rows[0];
  const latest = rows[rows.length - 1];
  const growth = first && latest && first.value > 0 ? ((latest.value - first.value) / first.value) * 100 : null;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[3px] text-red-600">Track Record</span>
        <h3 className="mt-4 text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">
          Year-wise Placement Count
        </h3>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="rounded-3xl border border-gray-200 bg-gray-50 p-5 shadow-lg sm:p-8 dark:border-slate-700 dark:bg-slate-900"
      >
        {/* card header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-red-100 dark:bg-red-900/30">
              <HiOutlineTrophy className="h-5 w-5 text-red-600" aria-hidden="true" />
            </span>
            <div>
              <h4 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-white">Total Placements</h4>
              <p className="text-sm text-gray-500 dark:text-slate-400">
                A.Y. {first?.year} to {latest?.year}
              </p>
            </div>
          </div>

          {growth !== null && rows.length > 1 && (
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800">
              <HiArrowTrendingUp className="h-4 w-4" aria-hidden="true" />
              {growth >= 0 ? "+" : ""}
              {growth.toFixed(0)}% since {first.year}
            </span>
          )}
        </div>

        {/* chart */}
        <figure aria-label="Year-wise placement count bar chart" className="mt-4">
          <div className="relative ml-12 mt-10 h-64 sm:h-72">
            {/* grid lines + y-axis labels */}
            {ticks.map((t) => (
              <div
                key={t}
                aria-hidden="true"
                className="absolute inset-x-0"
                style={{ bottom: `${(t / top) * 100}%` }}
              >
                <span className="absolute -left-12 w-10 -translate-y-1/2 text-right text-[11px] font-medium text-gray-400 dark:text-slate-500">
                  {fmt(t)}
                </span>
                <span
                  className={`block w-full ${
                    t === 0
                      ? "h-px bg-gray-300 dark:bg-slate-600"
                      : "border-t border-dashed border-gray-200 dark:border-slate-700/80"
                  }`}
                />
              </div>
            ))}

            {/* bars */}
            <div className="absolute inset-0 flex items-end justify-around gap-3 px-2 sm:px-8">
              {rows.map((item, i) => {
                const isLatest = i === rows.length - 1;
                const height = `${(item.value / top) * 100}%`;
                return (
                  <div key={item.year} className="group relative flex h-full max-w-[90px] flex-1 items-end">
                    <motion.div
                      initial={{ height: reduce ? height : 0 }}
                      whileInView={{ height }}
                      viewport={{ once: true }}
                      transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className={`relative w-full rounded-t-xl bg-gradient-to-t shadow-md transition-[filter] duration-200 group-hover:brightness-110 ${
                        isLatest ? "from-[#A00C24] to-[#E11D2E]" : "from-[#C8102E] to-[#EF4444]/90"
                      }`}
                    >
                      <motion.span
                        initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 6 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: reduce ? 0 : 0.6 + i * 0.12 }}
                        className={`absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold tabular-nums sm:text-sm ${
                          isLatest
                            ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                            : "text-gray-800 dark:text-gray-100"
                        }`}
                      >
                        {fmt(item.value)}
                      </motion.span>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* x-axis labels */}
          <div className="ml-12 mt-3 flex justify-around gap-3 px-2 sm:px-8">
            {rows.map((item) => (
              <span
                key={item.year}
                className="max-w-[90px] flex-1 text-center text-xs font-semibold text-gray-600 dark:text-slate-400"
              >
                <span className="sm:hidden">{shortYear(item.year)}</span>
                <span className="hidden sm:inline">{item.year}</span>
              </span>
            ))}
          </div>

          {/* same numbers as text, for screen readers */}
          <figcaption className="sr-only">
            {rows.map((r) => `${r.year}: ${fmt(r.value)} placements`).join(", ")}
          </figcaption>
        </figure>
      </motion.div>
    </div>
  );
};

export default YearWisePlacementCount;