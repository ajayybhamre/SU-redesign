import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_0868.webp";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineUserGroup,
  HiOutlinePhone,
  HiOutlineEnvelope,
} from "react-icons/hi2";

import { academicCouncil } from "./data/academicCouncilData";

// Continuous serial numbers across all categories
let counter = 0;
const numberedCouncil = academicCouncil.map((g) => ({
  ...g,
  members: g.members.map((p) => ({ ...p, no: ++counter })),
}));

const AcademicCouncil = () => {
  return (
    <>
      <SEO {...seoData.academicCouncil} />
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
              <HiOutlineUserGroup className="h-4 w-4" />
              Governance
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              Academic Council Members
            </h1>
            <p className="mt-4 max-w-2xl text-white/80">
              The statutory body that oversees academic standards, curricula
              and policies at Sandip University.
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
            <span className="font-semibold text-red-600">
              Academic Council Members
            </span>
          </nav>
        </div>
      </div>

      {/* MAIN */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto space-y-10 px-4">
          {numberedCouncil.map((group) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-4 border-l-4 border-red-600 pl-3 text-lg font-bold text-gray-900 dark:text-white md:text-xl">
                {group.category}
              </h2>

              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
                {/* Desktop table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-900">
                        <th className="w-16 px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Sr. No.
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Name
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Designation
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Contact No. &amp; E-mail
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.members.map((p) => {
                        return (
                          <tr
                            key={`${p.name}-${p.no}`}
                            className="border-b border-gray-100 last:border-0 odd:bg-white even:bg-gray-50/50 dark:border-slate-800 dark:odd:bg-transparent dark:even:bg-slate-900/40"
                          >
                            <td className="px-5 py-4 align-top text-gray-600 dark:text-gray-300">
                              {String(p.no).padStart(2, "0")}
                            </td>
                            <td className="px-5 py-4 align-top">
                              <div className="font-semibold text-gray-900 dark:text-white">
                                {p.name}
                              </div>
                              {p.detail.map((d) => (
                                <div
                                  key={d}
                                  className="leading-6 text-gray-600 dark:text-gray-300"
                                >
                                  {d}
                                </div>
                              ))}
                            </td>
                            <td className="px-5 py-4 align-top">
                              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/30 dark:text-red-300">
                                {p.role}
                              </span>
                            </td>
                            <td className="px-5 py-4 align-top text-gray-600 dark:text-gray-300">
                              {p.phone || p.email ? (
                                <>
                                  {p.phone && (
                                    <a
                                      href={`tel:${p.phone.replace(/\s/g, "")}`}
                                      className="flex items-center gap-2 hover:text-red-600"
                                    >
                                      <HiOutlinePhone className="h-4 w-4 text-red-600" />
                                      {p.phone}
                                    </a>
                                  )}
                                  {p.email && (
                                    <a
                                      href={`mailto:${p.email}`}
                                      className="mt-1 flex items-center gap-2 break-all hover:text-red-600"
                                    >
                                      <HiOutlineEnvelope className="h-4 w-4 shrink-0 text-red-600" />
                                      {p.email}
                                    </a>
                                  )}
                                </>
                              ) : (
                                "-"
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile stacked cards */}
                <div className="divide-y divide-gray-100 dark:divide-slate-800 md:hidden">
                  {group.members.map((p) => {
                    return (
                      <div key={`${p.name}-m-${p.no}`} className="space-y-2 p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {String(p.no).padStart(2, "0")}. {p.name}
                            </div>
                            {p.detail.map((d) => (
                              <div
                                key={d}
                                className="text-sm leading-6 text-gray-600 dark:text-gray-300"
                              >
                                {d}
                              </div>
                            ))}
                          </div>
                          <span className="shrink-0 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/30 dark:text-red-300">
                            {p.role}
                          </span>
                        </div>
                        {p.phone && (
                          <a
                            href={`tel:${p.phone.replace(/\s/g, "")}`}
                            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                          >
                            <HiOutlinePhone className="h-4 w-4 text-red-600" />
                            {p.phone}
                          </a>
                        )}
                        {p.email && (
                          <a
                            href={`mailto:${p.email}`}
                            className="flex items-center gap-2 break-all text-sm text-gray-700 dark:text-gray-300"
                          >
                            <HiOutlineEnvelope className="h-4 w-4 shrink-0 text-red-600" />
                            {p.email}
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AcademicCouncil;
