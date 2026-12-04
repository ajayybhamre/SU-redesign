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
  HiOutlineShieldCheck,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineArrowDownTray,
  HiOutlineHeart,
  HiOutlineUsers,
  HiOutlineAcademicCap,
  HiOutlineBeaker,
  HiOutlineBanknotes,
  HiOutlineComputerDesktop,
  HiOutlineBriefcase,
} from "react-icons/hi2";

// Load local policy PDFs from src/assets/pdfs/policy
const pdfFiles = import.meta.glob("../../../assets/pdfs/policy/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const getPdfUrl = (fileName) => {
  const match = Object.keys(pdfFiles).find((path) => path.endsWith(`/${fileName}`));
  return match ? pdfFiles[match] : null;
};

const policies = [
  {
    title: "Mental Health and Student Wellbeing Policy",
    category: "Student Wellbeing",
    file: "Uniform-Mental.pdf",
    icon: HiOutlineHeart,
  },
  {
    title: "HR Policy",
    category: "Human Resources",
    file: "HR-POLICY.pdf",
    icon: HiOutlineBriefcase,
  },
  {
    title: "Scholarship Policy",
    category: "Financial Aid",
    file: "Scholarship-Policy.pdf",
    icon: HiOutlineAcademicCap,
  },
  {
    title: "Research Policy",
    category: "Research & Consultancy",
    file: "Research_and_Consultancy_SUN_policy_updated-1.pdf",
    icon: HiOutlineBeaker,
  },
  {
    title: "Fund Mobilization Policy SSR",
    category: "Finance & Resources",
    file: "Fund-Mobilization-PolicySSR.pdf",
    icon: HiOutlineBanknotes,
  },
  {
    title: "E-Governance Policy",
    category: "Digital Governance",
    file: "E-Governance-Policy.pdf",
    icon: HiOutlineComputerDesktop,
  },
  {
    title: "Employees Welfare Policy",
    category: "Staff Welfare",
    file: "Employees-Welfare-Policy.pdf",
    icon: HiOutlineUsers,
  },
];

const SunPolicy = () => {
  return (
    <>
      <SEO {...seoData.sunPolicy} />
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
              <HiOutlineShieldCheck className="h-4 w-4" />
              Institutional Guidelines
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              SUN Policies
            </h1>
            <p className="mt-4 max-w-2xl text-white/80">
              Official university policies, institutional rules and governance
              guidelines of Sandip University.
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
            <span className="font-semibold text-red-600">SUN Policies</span>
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
            className="mb-10 flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 dark:border-slate-800 md:flex-row md:items-end"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                Policy Documents
              </span>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                Sun Policies
              </h2>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {policies.length} official policy documents available in PDF format
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {policies.map((policy, index) => {
              const Icon = policy.icon;
              const pdfUrl = getPdfUrl(policy.file);

              return (
                <motion.div
                  key={policy.file}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-red-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white dark:bg-red-950/40 dark:text-red-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600 dark:bg-slate-800 dark:text-gray-300">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <span className="mt-5 inline-block text-xs font-semibold uppercase tracking-wider text-red-600 dark:text-red-400">
                      {policy.category}
                    </span>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-gray-900 dark:text-white">
                      {policy.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                      <HiOutlineDocumentText className="h-4 w-4 shrink-0" />
                      PDF Document
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4 dark:border-slate-800">
                    <a
                      href={pdfUrl || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (!pdfUrl) {
                          e.preventDefault();
                        }
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                    >
                      View Policy
                      <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
                    </a>
                    <a
                      href={pdfUrl || undefined}
                      download={policy.file}
                      aria-label={`Download ${policy.title}`}
                      onClick={(e) => {
                        if (!pdfUrl) {
                          e.preventDefault();
                        }
                      }}
                      className="inline-flex items-center justify-center rounded-lg border border-gray-200 p-2.5 text-gray-600 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:text-gray-300 dark:hover:border-red-500 dark:hover:text-red-400"
                      title="Download PDF"
                    >
                      <HiOutlineArrowDownTray className="h-5 w-5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default SunPolicy;
