import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_9935.jpg";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineMagnifyingGlass,
  HiOutlineBanknotes,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineInformationCircle,
  HiOutlinePhone,
} from "react-icons/hi2";

import {
  academicYear,
  pdfLinks,
  eligibility,
  feeGroups,
  schoolFilters,
  generalNotes,
  phdEligibility,
  phdRows,
  phdNotes,
} from "./data/feeStructureData";

const levelFilters = ["All", "Diploma", "UG", "UG - Lateral Entry", "PG"];

const isHeading = (row) => row[7] === "-";

const FeeStructure = () => {
  const [school, setSchool] = useState("all");
  const [level, setLevel] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const groups = useMemo(() => {
    if (school === "phd") return [];
    return feeGroups
      .filter((g) => school === "all" || g.schoolId === school)
      .filter((g) => level === "All" || g.level === level)
      .map((g) => ({
        ...g,
        rows: q
          ? g.rows.filter((r) => r[0].toLowerCase().includes(q))
          : g.rows,
      }))
      .filter((g) => g.rows.length > 0);
  }, [school, level, q]);

  const showPhd =
    (school === "all" || school === "phd") &&
    (level === "All") &&
    (!q || "ph.d phd doctoral research".includes(q));

  return (
    <>
      <SEO {...seoData.feeStructure} />
      <Header />

      {/* HERO */}
      <section
        className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroImage})`,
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
              <HiOutlineBanknotes className="h-4 w-4" />
              Admissions {academicYear}
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              Fee Structure A.Y {academicYear}
            </h1>
            <p className="mt-4 max-w-2xl text-white/80">
              Programme-wise academic and special fees for every school at
              Sandip University, with eligibility criteria for each course.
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
            <span className="text-gray-500 dark:text-gray-400">
              Useful Links
            </span>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold text-red-600">Fee Structure</span>
          </nav>
        </div>
      </div>

      {/* MAIN */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          {/* FILTERS */}
          <div className="sticky top-16 z-20 -mx-4 mb-10 border-b border-gray-200 bg-gray-50/95 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {schoolFilters.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSchool(s.id)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                      school === s.id
                        ? "border-red-600 bg-red-600 text-white"
                        : "border-gray-300 bg-white text-gray-700 hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-300"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-200"
                  aria-label="Filter by level"
                >
                  {levelFilters.map((l) => (
                    <option key={l} value={l}>
                      {l === "All" ? "All Levels" : l}
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search programme..."
                    className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-700 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-200 sm:w-64"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PROGRAMME TABLES */}
          <div className="space-y-10">
            {groups.map((g) => (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-gradient-to-r from-red-50 to-white px-5 py-4 dark:border-slate-800 dark:from-red-950/30 dark:to-slate-900">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white md:text-xl">
                    {g.school}
                  </h2>
                  <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
                    {g.level}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[820px] text-left text-sm">
                    <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600 dark:bg-slate-800 dark:text-gray-300">
                      <tr>
                        <th className="px-4 py-3">Programme</th>
                        <th className="px-3 py-3 text-center">Sem</th>
                        <th className="px-3 py-3 text-center">Year</th>
                        <th className="px-3 py-3 text-center">Mode</th>
                        <th className="px-4 py-3">
                          Academic Fees
                          <span className="block normal-case text-[11px] font-normal">
                            Per Year (INR)
                          </span>
                        </th>
                        <th className="px-4 py-3">
                          Special Fees
                          <span className="block normal-case text-[11px] font-normal">
                            (Incl. Library &amp; Exam Fees) Per Year (INR)
                          </span>
                        </th>
                        <th className="px-4 py-3">Fees Per Year</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                      {g.rows.map((r, i) => {
                        const heading = isHeading(r);
                        return (
                          <tr
                            key={`${g.id}-${i}`}
                            className={
                              heading
                                ? "bg-gray-50 dark:bg-slate-800/50"
                                : "hover:bg-red-50/40 dark:hover:bg-slate-800/40"
                            }
                          >
                            <td className="px-4 py-3 align-top">
                              <div
                                className={`font-medium text-gray-900 dark:text-white ${
                                  heading ? "font-bold" : ""
                                }`}
                              >
                                {r[0]}
                              </div>
                              {!heading && (
                                <details className="mt-1 group">
                                  <summary className="cursor-pointer text-xs font-semibold text-red-600 hover:underline">
                                    Eligibility
                                  </summary>
                                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                                    {eligibility[r[4]]}
                                  </p>
                                </details>
                              )}
                            </td>
                            <td className="px-3 py-3 text-center align-top text-gray-700 dark:text-gray-300">
                              {r[1]}
                            </td>
                            <td className="px-3 py-3 text-center align-top text-gray-700 dark:text-gray-300">
                              {r[2]}
                            </td>
                            <td className="px-3 py-3 text-center align-top text-gray-700 dark:text-gray-300">
                              {r[3]}
                            </td>
                            <td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
                              {r[5]}
                            </td>
                            <td className="px-4 py-3 align-top text-gray-700 dark:text-gray-300">
                              {r[6]}
                            </td>
                            <td className="px-4 py-3 align-top font-semibold text-red-600">
                              {r[7]}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            ))}

            {groups.length === 0 && !showPhd && (
              <p className="rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500 dark:border-slate-700">
                No programmes match your filters.
              </p>
            )}
          </div>

          {/* GENERAL NOTE */}
          {school !== "phd" && (
            <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
              <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-amber-900 dark:text-amber-200">
                <HiOutlineInformationCircle className="h-5 w-5" />
                Note
              </h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-amber-900/90 dark:text-amber-100/80">
                {generalNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Ph.D */}
          {showPhd && (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="border-b border-gray-200 bg-gradient-to-r from-red-50 to-white px-5 py-4 dark:border-slate-800 dark:from-red-950/30 dark:to-slate-900">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white md:text-xl">
                  Ph.D Programmes Fee Structure
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-gray-100 text-xs uppercase tracking-wide text-gray-600 dark:bg-slate-800 dark:text-gray-300">
                    <tr>
                      <th className="px-4 py-3">Programme</th>
                      <th className="px-3 py-3">Year</th>
                      <th className="px-4 py-3">
                        Academic Fees
                        <span className="block normal-case text-[11px] font-normal">
                          Per Year (INR)
                        </span>
                      </th>
                      <th className="px-4 py-3">
                        Special Fees
                        <span className="block normal-case text-[11px] font-normal">
                          (Examination Fees) Per Year (INR)
                        </span>
                      </th>
                      <th className="px-4 py-3">Fees Per Year</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                    {phdRows.map((r) => (
                      <tr key={r[0]}>
                        <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                          {r[0]}
                        </td>
                        <td className="px-3 py-3 text-gray-700 dark:text-gray-300">
                          {r[1]}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {r[2]}
                        </td>
                        <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                          {r[3]}
                        </td>
                        <td className="px-4 py-3 font-semibold text-red-600">
                          {r[4]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-4 border-t border-gray-200 p-5 dark:border-slate-800">
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-red-600 hover:underline">
                    Eligibility
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    {phdEligibility}
                  </p>
                </details>

                <div>
                  <h3 className="mb-2 text-sm font-bold text-gray-900 dark:text-white">
                    Note
                  </h3>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-gray-600 dark:text-gray-400">
                    {phdNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* REFERENCE DOCUMENTS */}
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
              Eligibility Reference Documents
            </h3>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["Table 8.4 (B.Tech eligibility)", pdfLinks.t84],
                ["Table 8.4 (B.Plan eligibility)", pdfLinks.t84Planning],
                ["Table 1.10 of Appendix-1 (Lateral Entry)", pdfLinks.t110],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-4 text-sm font-medium text-gray-800 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:text-gray-200"
                >
                  <span className="flex items-center gap-2">
                    <HiOutlineDocumentText className="h-5 w-5 text-red-600" />
                    {label}
                  </span>
                  <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#7a0c12] to-[#a1121b] p-8 text-center md:flex-row md:text-left">
            <div>
              <h3 className="text-xl font-bold text-white">
                Need help with admissions?
              </h3>
              <p className="text-sm text-white/80">
                Talk to our admissions team for fee and scholarship queries.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-gray-100"
              >
                Enquire Now
              </Link>
              <a
                href="tel:18002122714"
                className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <HiOutlinePhone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default FeeStructure;
