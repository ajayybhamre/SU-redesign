
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO/SEO";
import seoData from "../../components/SEO/seoData";

import {
  HiOutlineHome,
  HiChevronRight,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

// Load UGC PDF files
const pdfFiles = import.meta.glob(
  "../../assets/pdfs/notice/*.pdf",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// UGC Notification Content
const ugcNotifications = [
  {
    title: "Letter of UGC Approval - Compliance",
    file: "UGC-Acceptance-of-Compliance.pdf",
  },
  {
    title: "Regulation of Prices of Drugs and Medical Devices",
    file: "UGC-Letter1.pdf",
  },
  {
    title: "Documentary Film Regarding Ragging",
    file: "UGC-Letter2.pdf",
  },
  {
    title: "Celebration of 3rd International Day of Yoga",
    file: "Celebration-of-3rd-International-Day-of-Yoga.pdf",
  },
];

const UGCNotification = () => {

  // Get PDF URL
  const getPdfUrl = (fileName) => {
    const pdfEntry = Object.entries(pdfFiles).find(
      ([path]) => path.split("/").pop() === fileName
    );

    if (!pdfEntry) {
      console.error("UGC PDF not found:", fileName);
      return null;
    }

    return pdfEntry[1];
  };

  return (
     <>
       <SEO {...seoData.notice} />
      <Header />
    <div className="min-h-screen bg-white dark:bg-slate-950">

      {/* BREADCRUMB */}

      <div className="
        bg-gray-50 dark:bg-slate-900
        border-b border-gray-200
        dark:border-slate-800
      ">
        <div className="container mx-auto px-4 py-4">

          <nav className="flex items-center flex-wrap gap-2 text-sm">

            <Link
              to="/"
              className="
                flex items-center gap-1
                text-gray-500 hover:text-red-600
                transition-colors
              "
            >
              <HiOutlineHome className="w-4 h-4" />
              Home
            </Link>

            <HiChevronRight className="w-4 h-4 text-gray-400" />

            <span className="text-gray-500 dark:text-gray-400">
              Quick Links
            </span>

            <HiChevronRight className="w-4 h-4 text-gray-400" />

            <span className="font-semibold text-red-600">
              UGC Notification
            </span>

          </nav>

        </div>
      </div>

      {/* MAIN CONTENT */}

      <section className="py-12 md:py-16 bg-gray-50 dark:bg-slate-950">

        <div className="container mx-auto px-4">

          {/* PAGE HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >

            <span className="
              text-red-600 font-semibold
              uppercase tracking-[3px] text-sm
            ">
              University Updates
            </span>

            <h1 className="
              mt-3 text-3xl md:text-4xl
              font-bold text-gray-900
              dark:text-white
            ">
              UGC Notification
            </h1>

          </motion.div>

          {/* UGC NOTIFICATIONS */}

          <div className="
            bg-white dark:bg-slate-900
            rounded-2xl border border-gray-200
            dark:border-slate-700
            p-5 md:p-8 shadow-sm
          ">

            <div className="mb-6">

              <h2 className="
                text-xl md:text-2xl
                font-bold text-gray-900
                dark:text-white
              ">
                UGC Notification
              </h2>

              <div className="w-16 h-1 bg-red-600 mt-3 rounded-full" />

            </div>

            <div className="space-y-3">

              {/* e-Samadhaan Portal */}

              <motion.a
                href="https://samadhaan.ugc.ac.in"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 5 }}
                className="
                  group flex items-center gap-4
                  p-4 md:p-5 rounded-xl
                  border border-gray-200
                  dark:border-slate-700
                  hover:border-red-300
                  hover:bg-gray-50
                  dark:hover:bg-slate-800
                  transition-all
                "
              >

                <div className="
                  p-3 rounded-lg
                  bg-red-50 text-red-600
                  dark:bg-red-950/40
                ">
                  <HiOutlineDocumentText className="w-6 h-6" />
                </div>

                <div className="flex-1">
                  <h3 className="
                    font-semibold text-gray-800
                    dark:text-white
                    group-hover:text-red-600
                  ">
                    e-Samadhaan Portal
                  </h3>
                </div>

                <HiOutlineArrowTopRightOnSquare
                  className="w-5 h-5 text-gray-400 group-hover:text-red-600"
                />

              </motion.a>

              {/* UGC PDF NOTICES */}

              {ugcNotifications.map((item, index) => {

                const pdfUrl = getPdfUrl(item.file);

                return (

                  <motion.a
                    key={item.file}
                    href={pdfUrl || undefined}
                    target="_blank"
                    rel="noopener noreferrer"

                    onClick={(e) => {
                      if (!pdfUrl) {
                        e.preventDefault();
                        alert(`PDF not found: ${item.file}`);
                      }
                    }}

                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.08,
                    }}

                    className="
                      group flex items-center gap-4
                      p-4 md:p-5 rounded-xl
                      border border-gray-200
                      dark:border-slate-700
                      hover:border-red-300
                      hover:bg-gray-50
                      dark:hover:bg-slate-800
                      hover:shadow-md
                      transition-all duration-300
                    "
                  >

                    <div className="
                      flex-shrink-0 p-3
                      rounded-lg bg-red-50
                      text-red-600
                      dark:bg-red-950/40
                      dark:text-red-400
                    ">
                      <HiOutlineDocumentText className="w-6 h-6" />
                    </div>

                    <div className="flex-1">

                      <h3 className="
                        text-sm md:text-base
                        font-semibold text-gray-800
                        dark:text-gray-100
                        group-hover:text-red-600
                        leading-relaxed
                      ">
                        {item.title}
                      </h3>

                    </div>

                    <HiOutlineArrowTopRightOnSquare
                      className="
                        w-5 h-5 flex-shrink-0
                        text-gray-400
                        group-hover:text-red-600
                      "
                    />

                  </motion.a>

                );

              })}

            </div>

          </div>

        </div>

      </section>

    </div>
     <Footer /></>
  );
};

export default UGCNotification;
