import { useState } from "react";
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
  HiOutlineUserGroup,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineArrowDownTray,
  HiOutlineCheckCircle,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

import { committeesList } from "./data/committeesData";

const pdfModules = import.meta.glob("../../../assets/pdfs/committees/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const getCommitteePdf = (fileName) => {
  const hit = Object.keys(pdfModules).find((k) => k.endsWith(`/${fileName}`));
  return hit ? pdfModules[hit] : null;
};

const Committees = () => {
  const [activeId, setActiveId] = useState(committeesList[0].id);
  const current =
    committeesList.find((c) => c.id === activeId) || committeesList[0];

  const hasResources =
    current.pdfs.length > 0 || current.externalLinks.length > 0;

  return (
    <>
      <SEO {...seoData.committees} />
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
              <HiOutlineUserGroup className="h-4 w-4" />
              Governance &amp; Support
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              University Committees
            </h1>
            <p className="mt-4 max-w-2xl text-white/85">
              Statutory committees, student welfare cells, grievance redressal,
              anti-ragging and equity bodies ensuring inclusive governance at
              Sandip University.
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
            <span className="font-semibold text-red-600">Committees</span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          {/* 11 COMMITTEE SELECTOR TABS */}
          <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div
              role="tablist"
              aria-label="University Committees"
              className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible md:pb-0"
            >
              {committeesList.map((c) => {
                const isActive = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(c.id)}
                    className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-red-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-red-50 hover:text-red-600 dark:text-gray-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {c.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE COMMITTEE PANEL */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10"
          >
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                  Statutory Body • {current.members.length} Members
                </span>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                  {current.title}
                </h2>
              </div>

              {current.dedicatedEmail && (
                <a
                  href={`mailto:${current.dedicatedEmail}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50/80 px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-300"
                >
                  <HiOutlineEnvelope className="h-4 w-4 shrink-0" />
                  {current.dedicatedEmail}
                </a>
              )}
            </div>

            {/* Women's Grievance Redressal Narrative (if present) */}
            {current.womensDetails && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-red-100 bg-gradient-to-r from-red-50/70 to-white p-6 dark:border-red-900/40 dark:from-red-950/30 dark:to-slate-900">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                    Aims
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {current.womensDetails.aims}
                  </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Objectives
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {current.womensDetails.objectives.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300"
                        >
                          <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Functions
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {current.womensDetails.functions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300"
                        >
                          <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6 dark:border-slate-800 dark:bg-slate-800/40">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Complaint Redressal Procedure
                  </h3>
                  <ol className="mt-4 space-y-3">
                    {current.womensDetails.procedure.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {/* Members Table (Desktop) + Stacked Cards (Mobile) */}
            <div>
              <h3 className="mb-4 border-l-4 border-red-600 pl-3 text-lg font-bold text-gray-900 dark:text-white">
                Committee Members
              </h3>

              <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700">
                {/* Desktop */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-800">
                        <th className="w-16 px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Sr. No.
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Name
                        </th>
                        {current.noContactColumn && (
                          <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Designation
                          </th>
                        )}
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          {current.noContactColumn ? "Position" : "Designation"}
                        </th>
                        {!current.noContactColumn && (
                          <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                            Contact No. &amp; E-mail
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {current.members.map((p) => (
                        <tr
                          key={p.sr}
                          className="border-b border-gray-100 last:border-0 odd:bg-white even:bg-gray-50/50 dark:border-slate-800 dark:odd:bg-transparent dark:even:bg-slate-800/40"
                        >
                          <td className="px-5 py-4 align-top font-semibold text-red-600">
                            {String(p.sr).padStart(2, "0")}
                          </td>
                          <td className="px-5 py-4 align-top">
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {p.name}
                            </div>
                            {!current.noContactColumn && p.detail && (
                              <div className="mt-0.5 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                                {p.detail}
                              </div>
                            )}
                          </td>
                          {current.noContactColumn && (
                            <td className="px-5 py-4 align-top text-gray-600 dark:text-gray-300">
                              {p.detail}
                            </td>
                          )}
                          <td className="px-5 py-4 align-top">
                            <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                              {p.role}
                            </span>
                          </td>
                          {!current.noContactColumn && (
                            <td className="px-5 py-4 align-top text-gray-600 dark:text-gray-300">
                              {p.phone || p.email ? (
                                <div className="space-y-1">
                                  {p.phone && (
                                    <a
                                      href={`tel:${p.phone.replace(/\s/g, "")}`}
                                      className="flex items-center gap-2 hover:text-red-600"
                                    >
                                      <HiOutlinePhone className="h-4 w-4 shrink-0 text-red-600" />
                                      {p.phone}
                                    </a>
                                  )}
                                  {p.email && (
                                    <a
                                      href={`mailto:${p.email}`}
                                      className="flex items-center gap-2 break-all hover:text-red-600"
                                    >
                                      <HiOutlineEnvelope className="h-4 w-4 shrink-0 text-red-600" />
                                      {p.email}
                                    </a>
                                  )}
                                </div>
                              ) : (
                                "-"
                              )}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="divide-y divide-gray-100 dark:divide-slate-800 md:hidden">
                  {current.members.map((p) => (
                    <div key={p.sr} className="space-y-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {String(p.sr).padStart(2, "0")}. {p.name}
                          </div>
                          {p.detail && (
                            <div className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                              {p.detail}
                            </div>
                          )}
                        </div>
                        <span className="shrink-0 rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                          {p.role}
                        </span>
                      </div>
                      {p.phone && (
                        <a
                          href={`tel:${p.phone.replace(/\s/g, "")}`}
                          className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300"
                        >
                          <HiOutlinePhone className="h-3.5 w-3.5 text-red-600" />
                          {p.phone}
                        </a>
                      )}
                      {p.email && (
                        <a
                          href={`mailto:${p.email}`}
                          className="flex items-center gap-2 break-all text-xs text-gray-700 dark:text-gray-300"
                        >
                          <HiOutlineEnvelope className="h-3.5 w-3.5 shrink-0 text-red-600" />
                          {p.email}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SGRC Grievance Nature & Resolution Process */}
            {current.sgrcDetails && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-100 bg-red-50/70 p-5 dark:border-red-900/40 dark:bg-red-950/30">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      Student Grievance Redressal Desk
                    </h4>
                    <div className="mt-1.5 flex flex-wrap gap-4 text-sm text-gray-700 dark:text-gray-300">
                      <a
                        href={`mailto:${current.sgrcDetails.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-red-600"
                      >
                        <HiOutlineEnvelope className="h-4 w-4 text-red-600" />
                        {current.sgrcDetails.email}
                      </a>
                      <a
                        href={`tel:${current.sgrcDetails.phone}`}
                        className="inline-flex items-center gap-1.5 hover:text-red-600"
                      >
                        <HiOutlinePhone className="h-4 w-4 text-red-600" />
                        {current.sgrcDetails.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Nature of Grievance / Complaint to be Considered
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                      {current.sgrcDetails.natureIntro}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {current.sgrcDetails.natureList.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                        >
                          <HiOutlineShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Process for Grievance / Complaint Resolution
                    </h3>
                    <ol className="mt-4 space-y-3">
                      {current.sgrcDetails.processSteps.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            )}

            {/* Documents & Portal Links */}
            {hasResources && (
              <div className="space-y-4 border-t border-gray-200 pt-6 dark:border-slate-800">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Policies, Circulars &amp; Portals
                </h3>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {current.pdfs.map((doc) => {
                    const pdfUrl = getCommitteePdf(doc.file);
                    return (
                      <div
                        key={doc.file}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-gray-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">
                            <HiOutlineDocumentText className="h-5 w-5" />
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {doc.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <a
                            href={pdfUrl || undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                          >
                            View
                            <HiOutlineArrowTopRightOnSquare className="h-3.5 w-3.5" />
                          </a>
                          <a
                            href={pdfUrl || undefined}
                            download={doc.file}
                            aria-label={`Download ${doc.label}`}
                            title="Download PDF"
                            className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-300"
                          >
                            <HiOutlineArrowDownTray className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    );
                  })}

                  {current.externalLinks.map((ext) => (
                    <a
                      key={ext.url}
                      href={ext.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-4 font-semibold transition-all ${
                        ext.primary
                          ? "border-red-600 bg-red-600 text-white hover:bg-red-700"
                          : "border-gray-200 bg-white text-gray-900 hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800/40 dark:text-white"
                      }`}
                    >
                      <span className="text-sm">{ext.label}</span>
                      <HiOutlineArrowTopRightOnSquare className="h-4 w-4 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Committees;
