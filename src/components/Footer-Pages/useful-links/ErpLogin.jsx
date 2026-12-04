import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import bgImage from "../../../assets/images/IMG_0862.webp";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineUsers,
  HiOutlineArrowRight,
  HiOutlinePhone,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import { CONTACT_EMAIL } from "../../../utils/siteConfig";

const logins = [
  {
    title: "Staff Login",
    desc: "Faculty and administrative staff portal.",
    icon: HiOutlineAcademicCap,
    href: "https://erp.sandipuniversity.com/login",
  },
  {
    title: "Student Login",
    desc: "Access your academics, fees and results.",
    icon: HiOutlineBookOpen,
    href: "https://erp.sandipuniversity.com/login/index/student",
    featured: true,
  },
  {
    title: "Parent Login",
    desc: "Track your ward's progress and updates.",
    icon: HiOutlineUsers,
    href: "https://erp.sandipuniversity.com/login/index/parent",
  },
];

const ErpLogin = () => {
  return (
    <>
      <SEO {...seoData.erpLogin} />
      <Header />

      {/* Single-screen layout on desktop: no page scroll */}
      <main
        className="relative flex min-h-screen flex-col overflow-hidden pt-28 lg:h-screen lg:min-h-0 lg:pt-24"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

        <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-8 pb-16 lg:py-4 lg:pb-12">
          {/* Breadcrumb */}
          <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-white/80">
            <Link
              to="/"
              className="flex items-center gap-1 transition-colors hover:text-white"
            >
              <HiOutlineHome className="h-4 w-4" />
              Home
            </Link>
            <HiChevronRight className="h-4 w-4 text-white/50" />
            <span className="text-white/70">Useful Links</span>
            <HiChevronRight className="h-4 w-4 text-white/50" />
            <span className="font-semibold text-white">ERP Login</span>
          </nav>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center lg:mb-6"
          >
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
              Student, Parent &amp; Staff Portal
            </span>
            <h1 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              ERP Login
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-white/80">
              Choose your portal below to sign in to the Sandip University ERP.
            </p>
          </motion.div>

          {/* Login cards */}
          <div className="grid gap-5 md:grid-cols-3">
            {logins.map((l, i) => {
              const Icon = l.icon;
              return (
                <motion.div
                  key={l.title}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                  className={`flex flex-col items-center rounded-2xl p-7 text-center shadow-xl transition-transform hover:-translate-y-1 lg:p-6 ${
                    l.featured
                      ? "bg-white text-gray-900 ring-4 ring-white/30"
                      : "bg-white/95 text-gray-900"
                  }`}
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full ${
                      l.featured
                        ? "bg-red-600 text-white"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-xl font-bold">{l.title}</h2>
                  <p className="mt-1 text-sm text-gray-600">{l.desc}</p>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                  >
                    Click Here
                    <HiOutlineArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Help strip */}
          <div className="mt-8 flex flex-col items-center justify-center gap-2 text-sm text-white/85 sm:flex-row sm:gap-6 lg:mt-6">
            <span>For any queries:</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <HiOutlineEnvelope className="h-4 w-4" />
              {CONTACT_EMAIL}
            </a>
            <a
              href="tel:18002122714"
              className="inline-flex items-center gap-2 hover:text-white"
            >
              <HiOutlinePhone className="h-4 w-4" />
              1800-212-2714
            </a>
          </div>
        </div>
      </main>

      {/* Pulled up over the image so the footer's rounded corners show the photo, not white */}
      <div className="relative z-10 -mt-10">
        <Footer />
      </div>
    </>
  );
};

export default ErpLogin;
