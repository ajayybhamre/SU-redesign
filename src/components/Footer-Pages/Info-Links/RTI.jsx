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
  HiOutlineScale,
  HiOutlineEnvelope,
  HiOutlineMapPin,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

const officers = [
  {
    sr: 1,
    name: "Mr. Pravin H. Bharti",
    designation: "Registrar",
    role: "Public Information Officer",
    organization: "Sandip University, Nashik (Maharashtra)",
    email: "registrar@sandipuniversity.edu.in",
  },
  {
    sr: 2,
    name: "Prof. (Dr.) Rajendra Sinha",
    designation: "Vice-Chancellor",
    role: "Appellate Authority",
    organization: "Sandip University, Nashik (Maharashtra)",
    email: "",
  },
];

const RTI = () => {
  return (
    <>
      <SEO {...seoData.rti} />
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
              <HiOutlineScale className="h-4 w-4" />
              RTI Act, 2005
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              Right To Information (RTI)
            </h1>
            <p className="mt-4 max-w-2xl text-white/85">
              Statutory Declaration Under Section 4(1)(b) of the Right to
              Information (RTI) Act, 2005.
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
            <span className="font-semibold text-red-600">
              Right To Information
            </span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-10 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10"
          >
            {/* STATUTORY DECLARATION */}
            <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/70 to-white p-6 dark:border-red-900/40 dark:from-red-950/30 dark:to-slate-900 md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                  <HiOutlineShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[2.5px] text-red-600 dark:text-red-400">
                    Statutory Declaration
                  </span>
                  <h2 className="mt-1.5 text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                    Statutory Declaration Under Section 4(1)(b) of the (RTI)
                    Act, 2005
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300 md:text-base">
                    Information sought under the Act would be scrutinized and
                    considered if the RTI application received by Sandip
                    University fulfills the criteria for providing the
                    information sought and is in accordance with the provisions
                    stipulated in the Act.
                  </p>
                </div>
              </div>
            </div>

            {/* PUBLIC INFORMATION OFFICERS */}
            <div className="space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                  Designated Authorities
                </span>
                <h2 className="mt-2 border-l-4 border-red-600 pl-3 text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                  Names, Designations and Other Particulars of Public
                  Information Officers
                </h2>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700">
                {/* Desktop Table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-800">
                        <th className="w-20 px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Sr.No
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Name
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Designation
                        </th>
                        <th className="px-5 py-4 text-left font-bold text-gray-900 dark:text-white">
                          Contact Details
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {officers.map((item) => (
                        <tr
                          key={item.sr}
                          className="border-b border-gray-100 last:border-0 odd:bg-white even:bg-gray-50/50 dark:border-slate-800 dark:odd:bg-transparent dark:even:bg-slate-800/40"
                        >
                          <td className="px-5 py-5 align-top font-semibold text-red-600">
                            {String(item.sr).padStart(2, "0")}
                          </td>
                          <td className="px-5 py-5 align-top font-bold text-gray-900 dark:text-white">
                            {item.name}
                          </td>
                          <td className="px-5 py-5 align-top">
                            <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                              {item.designation}
                            </span>
                          </td>
                          <td className="space-y-1.5 px-5 py-5 align-top text-gray-700 dark:text-gray-300">
                            <div className="font-semibold text-gray-900 dark:text-white">
                              {item.role}
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                              <HiOutlineMapPin className="h-4 w-4 shrink-0 text-red-600" />
                              {item.organization}
                            </div>
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 hover:underline dark:text-red-400"
                              >
                                <HiOutlineEnvelope className="h-4 w-4 shrink-0" />
                                {item.email}
                              </a>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="divide-y divide-gray-100 dark:divide-slate-800 md:hidden">
                  {officers.map((item) => (
                    <div key={item.sr} className="space-y-2.5 p-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-red-600">
                            #{String(item.sr).padStart(2, "0")}
                          </span>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {item.name}
                          </h3>
                        </div>
                        <span className="shrink-0 rounded-full bg-red-50 px-3 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                          {item.designation}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {item.role}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                        <HiOutlineMapPin className="h-4 w-4 shrink-0 text-red-600" />
                        {item.organization}
                      </div>
                      {item.email && (
                        <a
                          href={`mailto:${item.email}`}
                          className="inline-flex items-center gap-1.5 break-all text-xs font-medium text-red-600 hover:underline dark:text-red-400"
                        >
                          <HiOutlineEnvelope className="h-4 w-4 shrink-0" />
                          {item.email}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default RTI;
