import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  HiOutlineBanknotes,
  HiOutlineBuildingOffice2,
  HiOutlineUserGroup,
  HiArrowTrendingUp,
} from "react-icons/hi2";

import {
  studentsPlacedGrowth,
  companiesVisitedGrowth,
  salaryGrowth,
} from "./data/summaryStats";

/* ─────────────────────────────────────────────────────────────
   BAR COLOURS — one per year, oldest → newest (same palette as the
   brochure charts). If there are more years, the colours repeat.
   ───────────────────────────────────────────────────────────── */
const BAR_COLORS = ["#F4895F", "#EF5A5A", "#6B4A57"];

/* ─────────────────────────────────────────────────────────────
   THE THREE CHARTS (tabs). Add / remove / reorder here.
   - data:     [{ year: "2023-2024", value: 67 }, ...] from summaryStats
   - decimals: how many decimals to show (0 → 67%, 2 → 61.27%)
   ───────────────────────────────────────────────────────────── */
const METRICS = [
  {
    id: "placed",
    tab: "Students Placed",
    title: "% of Students Placed",
    Icon: HiOutlineUserGroup,
    data: studentsPlacedGrowth,
    decimals: 0,
  },
  {
    id: "companies",
    tab: "Companies Visited",
    title: "% Increase in Companies Visited",
    Icon: HiOutlineBuildingOffice2,
    data: companiesVisitedGrowth,
    decimals: 2,
  },
  {
    id: "salary",
    tab: "Average Salary",
    title: "% Increase in Average Salary",
    Icon: HiOutlineBanknotes,
    data: salaryGrowth,
    decimals: 2,
  },
];

const fmt = (value, decimals) => `${Number(value).toFixed(decimals)}%`;

/* Short label for the x-axis on small screens: "2023-2024" → "23-24" */
const shortYear = (year) => year.replace(/20(\d{2})/g, "$1");

/* ─────────────────────────────────────────────────────────────
   Bar chart (pure CSS + framer-motion, no chart library needed)
   ───────────────────────────────────────────────────────────── */
function BarChart({ rows, decimals, label }) {
  const reduce = useReducedMotion();

  // Round the top of the scale up to the next 20 (max 100 for percentages ≤ 100)
  const max = Math.max(...rows.map((r) => r.value), 1);
  const top = Math.ceil(max / 20) * 20;
  const ticks = Array.from({ length: 6 }, (_, i) => (top / 5) * (5 - i)); // e.g. 100, 80 … 0

  return (
    <figure aria-label={label} className="w-full">
      {/* plot area */}
      <div className="relative ml-11 mt-8 h-56 sm:h-64">
        {/* grid lines + y-axis labels */}
        {ticks.map((t) => (
          <div
            key={t}
            className="absolute inset-x-0 flex items-center"
            style={{ bottom: `${(t / top) * 100}%` }}
            aria-hidden="true"
          >
            <span className="absolute -left-11 w-9 -translate-y-1/2 text-right text-[11px] font-medium text-gray-400 dark:text-slate-500">
              {t}%
            </span>
            <span
              className={`h-px w-full -translate-y-1/2 ${
                t === 0 ? "bg-gray-300 dark:bg-slate-600" : "border-t border-dashed border-gray-200 dark:border-slate-700/80"
              }`}
            />
          </div>
        ))}

        {/* bars */}
        <div className="absolute inset-0 flex items-end justify-around gap-3 px-2 sm:px-6">
          {rows.map((item, i) => {
            const color = BAR_COLORS[i % BAR_COLORS.length];
            const isLatest = i === rows.length - 1;
            return (
              <div key={item.year} className="group relative flex h-full max-w-[96px] flex-1 items-end">
                <motion.div
                  initial={{ height: reduce ? `${(item.value / top) * 100}%` : 0 }}
                  whileInView={{ height: `${(item.value / top) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full rounded-t-xl shadow-md transition-[filter] duration-200 group-hover:brightness-110"
                  style={{ background: `linear-gradient(to top, ${color}, ${color}dd)` }}
                >
                  {/* value above the bar */}
                  <motion.span
                    initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: reduce ? 0 : 0.6 + i * 0.15 }}
                    className={`absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold sm:text-sm ${
                      isLatest
                        ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                        : "text-gray-800 dark:text-gray-100"
                    }`}
                  >
                    {fmt(item.value, decimals)}
                  </motion.span>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* x-axis labels */}
      <div className="ml-11 mt-3 flex justify-around gap-3 px-2 sm:px-6">
        {rows.map((item) => (
          <span
            key={item.year}
            className="max-w-[96px] flex-1 text-center text-xs font-semibold text-gray-600 dark:text-slate-400"
          >
            <span className="sm:hidden">{shortYear(item.year)}</span>
            <span className="hidden sm:inline">{item.year}</span>
          </span>
        ))}
      </div>
    </figure>
  );
}

/* ─────────────────────────────────────────────────────────────
   Year / value table (matches the brochure layout)
   ───────────────────────────────────────────────────────────── */
function DataTable({ rows, title, decimals }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm dark:border-slate-700">
      <table className="w-full text-sm">
        <caption className="sr-only">{title} by year</caption>
        <thead>
          <tr>
            <th scope="col" className="bg-[#6B4A57] px-4 py-3 text-left font-semibold text-white">
              Year
            </th>
            <th scope="col" className="bg-[#F4895F] px-4 py-3 text-right font-semibold text-white">
              {title}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
          {rows.map((item, i) => (
            <tr key={item.year} className="transition-colors hover:bg-orange-50/60 dark:hover:bg-slate-800">
              <td className="px-4 py-3 font-medium text-gray-700 dark:text-slate-300">
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: BAR_COLORS[i % BAR_COLORS.length] }}
                  />
                  {item.year}
                </span>
              </td>
              <td className="px-4 py-3 text-right font-bold text-gray-900 tabular-nums dark:text-white">
                {fmt(item.value, decimals)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main section
   ───────────────────────────────────────────────────────────── */
const PlacementSummary = () => {
  const [activeId, setActiveId] = useState(METRICS[0].id);
  const metric = METRICS.find((m) => m.id === activeId) ?? METRICS[0];

  // oldest → newest, whatever order the data file has
  const rows = [...metric.data].sort((a, b) => a.year.localeCompare(b.year));
  const first = rows[0];
  const latest = rows[rows.length - 1];
  const change = latest && first ? latest.value - first.value : 0;

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-8 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[3px] text-red-600">
          Year On Year Growth
        </span>
        <h3 className="mt-4 text-2xl font-bold text-gray-900 md:text-4xl dark:text-white">
          Placement Summary
        </h3>
      </motion.div>

      {/* ── tabs ── */}
      <div
        role="tablist"
        aria-label="Placement summary charts"
        className="mx-auto mb-6 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-gray-200 bg-white p-1 shadow-sm dark:border-slate-700 dark:bg-slate-900"
      >
        {METRICS.map(({ id, tab, Icon }) => {
          const selected = id === activeId;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`ps-tab-${id}`}
              aria-selected={selected}
              aria-controls={`ps-panel-${id}`}
              onClick={() => setActiveId(id)}
              className={`relative flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                selected ? "text-white" : "text-gray-600 hover:text-red-600 dark:text-slate-300"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="ps-tab-pill"
                  className="absolute inset-0 rounded-full bg-red-600 shadow-md shadow-red-600/30"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon className="relative h-4 w-4" aria-hidden="true" />
              <span className="relative">{tab}</span>
            </button>
          );
        })}
      </div>

      {/* ── panel ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="rounded-3xl border border-gray-200 bg-gray-50 p-5 shadow-lg sm:p-8 dark:border-slate-700 dark:bg-slate-900"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={metric.id}
            id={`ps-panel-${metric.id}`}
            role="tabpanel"
            aria-labelledby={`ps-tab-${metric.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid items-center gap-8 lg:grid-cols-5"
          >
            {/* chart */}
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-red-100 dark:bg-red-900/30">
                  <metric.Icon className="h-5 w-5 text-red-600" aria-hidden="true" />
                </span>
                <h4 className="text-lg font-bold text-[#C8102E] sm:text-xl dark:text-red-400">{metric.title}</h4>
              </div>
              <BarChart rows={rows} decimals={metric.decimals} label={`${metric.title} bar chart`} />
            </div>

            {/* table + highlight */}
            <div className="space-y-4 lg:col-span-2">
              <DataTable rows={rows} title={metric.title} decimals={metric.decimals} />

              {rows.length > 1 && (
                <div className="flex items-center gap-4 rounded-xl bg-[#F3EBDD] p-4 dark:bg-slate-800">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-sm dark:bg-slate-900">
                    <HiArrowTrendingUp className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                  </span>
                  <p className="text-sm text-gray-700 dark:text-slate-300">
                    <span className="block text-xl font-extrabold text-gray-900 dark:text-white">
                      {change >= 0 ? "+" : ""}
                      {change.toFixed(metric.decimals)} points
                    </span>
                    from {first.year} to {latest.year}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default PlacementSummary;