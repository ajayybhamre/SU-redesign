import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_0862.webp";
import nssSymbol from "../../../assets/images/nss/nss.png";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineHeart,
  HiOutlineUserGroup,
  HiOutlineCalendarDays,
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineAcademicCap,
  HiOutlineHandRaised,
  HiOutlineChartBar,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineArrowDownTray,
  HiOutlineMagnifyingGlass,
} from "react-icons/hi2";

import {
  nssTabs,
  nssAbout,
  nssDirector,
  nssCommittee,
  nssImportantDays,
  nssUsefulLinks,
  nssPillars,
  nssCalendars,
  nssEvents,
} from "./data/nssData";

const pdfFiles = import.meta.glob("../../../assets/pdfs/nss/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const getPdfUrl = (fileName) => {
  const match = Object.keys(pdfFiles).find((p) => p.endsWith(`/${fileName}`));
  return match ? pdfFiles[match] : null;
};

const TAB_ICONS = {
  about: HiOutlineHeart,
  committee: HiOutlineUserGroup,
  days: HiOutlineCalendarDays,
  links: HiOutlineGlobeAlt,
  outreach: HiOutlineHandRaised,
  social: HiOutlineSparkles,
  engagement: HiOutlineAcademicCap,
  impact: HiOutlineChartBar,
  calendar: HiOutlineCalendarDays,
  events: HiOutlineDocumentText,
};

const PillarGrid = ({ data }) => (
  <motion.div
    key={data.heading}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className="space-y-6"
  >
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        {data.heading}
      </h2>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        {data.subtitle}
      </p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.items.map((item, idx) => (
        <div
          key={item.title}
          className="flex items-start gap-3.5 rounded-2xl border border-gray-200 bg-gray-50/70 p-5 transition-all hover:border-red-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-red-900"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600 text-xs font-bold text-white">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
              {item.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const PdfCardList = ({ heading, badge, items }) => (
  <motion.div
    key={heading}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35 }}
    className="space-y-6"
  >
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
        {heading}
      </h2>
      {badge && (
        <span className="rounded-full bg-red-50 px-3.5 py-1 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
          {badge}
        </span>
      )}
    </div>

    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((doc) => {
        const pdfUrl = getPdfUrl(doc.file);
        return (
          <div
            key={doc.file}
            className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/60 p-5 transition-all hover:border-red-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                <HiOutlineDocumentText className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
                  {doc.year}
                </span>
                <h3 className="mt-1 font-bold text-gray-900 dark:text-white">
                  {doc.title}
                </h3>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-gray-200/80 pt-4 dark:border-slate-700/70">
              <a
                href={pdfUrl || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
              >
                View Document
                <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
              </a>
              <a
                href={pdfUrl || undefined}
                download={doc.file}
                aria-label={`Download ${doc.title}`}
                title="Download PDF"
                className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2.5 text-gray-600 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-300"
              >
                <HiOutlineArrowDownTray className="h-5 w-5" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  </motion.div>
);

const NSS = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [dayQuery, setDayQuery] = useState("");

  const filteredDays = useMemo(() => {
    const q = dayQuery.trim().toLowerCase();
    if (!q) return nssImportantDays;
    return nssImportantDays.filter(
      (d) =>
        d.event.toLowerCase().includes(q) ||
        d.date.toLowerCase().includes(q) ||
        d.celebration.toLowerCase().includes(q)
    );
  }, [dayQuery]);

  return (
    <>
      <SEO {...seoData.nss} />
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
            className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
                <HiOutlineHeart className="h-4 w-4" />
                Motto: Not Me But You
              </span>
              <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
                National Service Scheme (NSS)
              </h1>
              <p className="mt-4 max-w-2xl text-white/85">
                Orienting student youth to selfless community service, rural
                outreach, leadership and social transformation at Sandip
                University.
              </p>
            </div>

            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-3 shadow-xl md:h-28 md:w-28">
              <img
                src={nssSymbol}
                alt="National Service Scheme Symbol"
                className="h-full w-full object-contain"
              />
            </div>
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
            <span className="font-semibold text-red-600">NSS</span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          {/* RESPONSIVE TAB NAVIGATION */}
          <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div
              role="tablist"
              aria-label="NSS sections"
              className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible md:pb-0"
            >
              {nssTabs.map((tab) => {
                const Icon = TAB_ICONS[tab.id] || HiOutlineHeart;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-red-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-red-50 hover:text-red-600 dark:text-gray-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CONTENT PANEL */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10">
            {/* TAB 1: ABOUT NSS */}
            {activeTab === "about" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-10"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    Overview
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    {nssAbout.heading}
                  </h2>
                </div>

                {/* Basic Concept */}
                <div className="rounded-2xl border border-gray-100 bg-gray-50/70 p-6 dark:border-slate-800 dark:bg-slate-800/40">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Basic Concept
                  </h3>
                  <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-300">
                    {nssAbout.basicConcept}
                  </p>
                </div>

                {/* Motto + NSS Day */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/80 to-white p-6 dark:border-red-900/40 dark:from-red-950/30 dark:to-slate-900">
                    <span className="inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      The Motto
                    </span>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-red-700 dark:text-red-400">
                      “{nssAbout.mottoTitle}”
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {nssAbout.mottoText}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-800/40">
                    <span className="inline-block rounded-full bg-gray-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white dark:bg-slate-700">
                      NSS Day
                    </span>
                    <h3 className="mt-4 text-2xl font-extrabold text-gray-900 dark:text-white">
                      {nssAbout.nssDayDate} (Since 1969)
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {nssAbout.nssDayText}
                    </p>
                  </div>
                </div>

                {/* Symbol */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-gray-200 bg-gray-50/60 p-6 dark:border-slate-800 dark:bg-slate-800/40 md:flex-row">
                  <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
                    <img
                      src={nssSymbol}
                      alt="NSS Konark Sun-Chariot Wheel Symbol"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      The NSS Symbol
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {nssAbout.symbolText}
                    </p>
                  </div>
                </div>

                {/* Classification */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Classification of NSS Programme
                  </h3>
                  <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                    {nssAbout.classificationsIntro}
                  </p>
                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    {nssAbout.classifications.map((c, idx) => (
                      <div
                        key={c.title}
                        className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800"
                      >
                        <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                          Group 0{idx + 1}
                        </span>
                        <h4 className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                          {c.title}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                          {c.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: NSS COMMITTEE */}
            {activeTab === "committee" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      Leadership &amp; School Units
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                      NSS Committee
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-red-200 bg-red-50/70 px-5 py-3.5 dark:border-red-900/50 dark:bg-red-950/30">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
                      {nssDirector.role}
                    </span>
                    <span className="text-base font-bold text-gray-900 dark:text-white">
                      {nssDirector.name}
                    </span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700">
                  {/* Desktop Table */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-800">
                          <th className="w-20 px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Sr. No
                          </th>
                          <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Name of School
                          </th>
                          <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Co-ordinator
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {nssCommittee.map((row) => (
                          <tr
                            key={row.sr}
                            className="border-b border-gray-100 last:border-0 odd:bg-white even:bg-gray-50/50 dark:border-slate-800 dark:odd:bg-transparent dark:even:bg-slate-800/40"
                          >
                            <td className="px-5 py-4 font-semibold text-red-600">
                              {String(row.sr).padStart(2, "0")}
                            </td>
                            <td className="px-5 py-4 font-medium text-gray-900 dark:text-white">
                              {row.school}
                            </td>
                            <td className="px-5 py-4 text-gray-700 dark:text-gray-300">
                              {row.coordinator}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards */}
                  <div className="divide-y divide-gray-100 dark:divide-slate-800 md:hidden">
                    {nssCommittee.map((row) => (
                      <div key={row.sr} className="space-y-1.5 p-4">
                        <span className="text-xs font-bold text-red-600">
                          #{String(row.sr).padStart(2, "0")}
                        </span>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {row.school}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          Co-ordinator: {row.coordinator}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: IMPORTANT DAYS */}
            {activeTab === "days" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      Annual Observances
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                      Important Days
                    </h2>
                  </div>

                  <div className="relative w-full sm:w-72">
                    <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={dayQuery}
                      onChange={(e) => setDayQuery(e.target.value)}
                      placeholder="Search event or month..."
                      className="w-full rounded-xl border border-gray-300 bg-gray-50 py-2.5 pl-9 pr-3 text-sm text-gray-800 focus:border-red-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-gray-200"
                    />
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700">
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-800">
                          <th className="w-20 px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Sr.No
                          </th>
                          <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Anniversary / Event
                          </th>
                          <th className="w-44 px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Month &amp; Date
                          </th>
                          <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Celebration
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredDays.map((row) => (
                          <tr
                            key={row.sr}
                            className="border-b border-gray-100 last:border-0 odd:bg-white even:bg-gray-50/50 dark:border-slate-800 dark:odd:bg-transparent dark:even:bg-slate-800/40"
                          >
                            <td className="px-5 py-3.5 font-semibold text-red-600">
                              {String(row.sr).padStart(2, "0")}
                            </td>
                            <td className="px-5 py-3.5 font-medium text-gray-900 dark:text-white">
                              {row.event}
                            </td>
                            <td className="px-5 py-3.5 text-gray-700 dark:text-gray-300">
                              <span className="inline-block rounded-full bg-red-50 px-3 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                                {row.date}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-gray-600 dark:text-gray-300">
                              {row.celebration}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards */}
                  <div className="divide-y divide-gray-100 dark:divide-slate-800 md:hidden">
                    {filteredDays.map((row) => (
                      <div key={row.sr} className="space-y-1.5 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-red-600">
                            #{String(row.sr).padStart(2, "0")}
                          </span>
                          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                            {row.date}
                          </span>
                        </div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {row.event}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          {row.celebration}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: USEFUL LINKS */}
            {activeTab === "links" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                  Useful Links
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {nssUsefulLinks.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-6 transition-all hover:-translate-y-1 hover:border-red-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/40"
                    >
                      <div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white dark:bg-red-950/50 dark:text-red-400">
                          <HiOutlineGlobeAlt className="h-6 w-6" />
                        </div>
                        <h3 className="mt-4 font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 group-hover:underline">
                        Visit Portal
                        <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
                      </span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TABS 5–8: PILLARS */}
            {activeTab === "outreach" && <PillarGrid data={nssPillars.outreach} />}
            {activeTab === "social" && <PillarGrid data={nssPillars.social} />}
            {activeTab === "engagement" && (
              <PillarGrid data={nssPillars.engagement} />
            )}
            {activeTab === "impact" && <PillarGrid data={nssPillars.impact} />}

            {/* TAB 9: ACTIVITY CALENDAR */}
            {activeTab === "calendar" && (
              <PdfCardList
                heading="NSS Activity Calendar"
                badge="Academic Year 2026–27"
                items={nssCalendars}
              />
            )}

            {/* TAB 10: NSS EVENTS */}
            {activeTab === "events" && (
              <PdfCardList
                heading="NSS Event Reports"
                badge="AY 2026–27"
                items={nssEvents}
              />
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default NSS;
