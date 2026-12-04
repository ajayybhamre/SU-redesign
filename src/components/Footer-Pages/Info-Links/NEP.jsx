import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_0862.webp";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineAcademicCap,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineArrowDownTray,
  HiOutlineMagnifyingGlass,
  HiOutlineCalendarDays,
} from "react-icons/hi2";

import { nepNotifications, nepYearFilters } from "./data/nepData";

const pdfModules = import.meta.glob("../../../assets/pdfs/nep/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const getNepPdf = (fileName) => {
  const hit = Object.keys(pdfModules).find((k) => k.endsWith(`/${fileName}`));
  return hit ? pdfModules[hit] : null;
};

const NEP = () => {
  const [selectedYear, setSelectedYear] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return nepNotifications.filter((item) => {
      if (selectedYear !== "All" && item.academicYear !== selectedYear) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q)
      );
    });
  }, [selectedYear, query]);

  return (
    <>
      <SEO {...seoData.nep} />
      <Header />

      {/* HERO */}
      <section
        className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.62), rgba(0,0,0,0.62)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
              <HiOutlineAcademicCap className="h-4 w-4" />
              National Education Policy
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              NEP 2020 Notifications
            </h1>
            <p className="mt-4 max-w-2xl text-white/85">
              Official curriculum notifications, multidisciplinary electives
              (AEC, VEC, IKS, SEC &amp; Open Electives), and programme guidelines
              under NEP 2020 at Sandip University.
            </p>
          </motion.div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-gray-200 bg-gray-50 dark:border-slate-800 dark:bg-slate-900">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <Link
              to="/"
              className="flex items-center gap-1 text-gray-500 transition-colors hover:text-red-600"
            >
              <HiOutlineHome className="h-4 w-4" />
              Home
            </Link>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-500 dark:text-gray-400">Explore</span>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold text-red-600">NEP 2020</span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10">
            {/* HEADER + FILTERS */}
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                  NEP Notification
                </span>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                  Official Notifications
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                  {nepYearFilters.map((yr) => (
                    <button
                      key={yr}
                      onClick={() => setSelectedYear(yr)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                        selectedYear === yr
                          ? "bg-red-600 text-white"
                          : "border border-gray-300 bg-gray-50 text-gray-700 hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-300"
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search notifications..."
                    className="w-full rounded-xl border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-800 focus:border-red-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>

            {/* NOTIFICATIONS LIST */}
            <div className="space-y-4">
              {filtered.map((item, idx) => {
                const pdfUrl = getNepPdf(item.file);
                return (
                  <motion.div
                    key={item.file}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="group flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-gray-50/50 p-5 transition-all hover:border-red-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/40 md:flex-row md:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white dark:bg-red-950/50 dark:text-red-400">
                        <HiOutlineDocumentText className="h-6 w-6" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                            #{String(item.sr).padStart(2, "0")}
                          </span>
                          <span className="rounded-full bg-red-50 px-3 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                            {item.academicYear}
                          </span>
                          <span className="rounded-full bg-gray-200/80 px-3 py-0.5 text-xs font-medium text-gray-700 dark:bg-slate-700 dark:text-gray-200">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <HiOutlineCalendarDays className="h-3.5 w-3.5" />
                            Dated: {item.date}
                          </span>
                        </div>

                        <h3 className="font-semibold leading-relaxed text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 md:pl-4">
                      <a
                        href={pdfUrl || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 md:flex-initial"
                      >
                        View
                        <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
                      </a>
                      <a
                        href={pdfUrl || undefined}
                        download={item.file}
                        aria-label={`Download ${item.title}`}
                        title="Download PDF"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-300"
                      >
                        <HiOutlineArrowDownTray className="h-5 w-5" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}

              {filtered.length === 0 && (
                <p className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500 dark:border-slate-700">
                  No NEP notifications match your search.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NEP;
