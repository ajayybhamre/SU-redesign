
import { useState } from "react";
import { motion } from "framer-motion";

import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO/SEO";
import seoData from "../../components/SEO/seoData";

import {
  HiOutlineHome,
  HiChevronRight,
} from "react-icons/hi2";

import AnnouncementsNoticesTabs from "./components/AnnouncementsNoticesTabs";
import AnnouncementsNoticesContentArea from "./components/AnnouncementsNoticesContentArea";

const AnnouncementsNotices = () => {

  const [activeTab, setActiveTab] = useState("notices");

  return (
      <> <SEO {...seoData.notice} />
      <Header />
    <div className="
      min-h-screen
      bg-white
      dark:bg-slate-950
    ">

      {/* BREADCRUMB */}

      <div className="
        bg-gray-50
        dark:bg-slate-900
        border-b border-gray-200
        dark:border-slate-800
      ">
        <div className="
          container mx-auto
          px-4 py-4
        ">

          <nav className="
            flex items-center
            flex-wrap gap-2
            text-sm
          ">

            <Link
              to="/"
              className="
                flex items-center gap-1
                text-gray-500
                hover:text-red-600
                transition-colors
              "
            >
              <HiOutlineHome className="w-4 h-4" />
              Home
            </Link>

            <HiChevronRight className="
              w-4 h-4 text-gray-400
            " />

            <span className="
              text-gray-500
              dark:text-gray-400
            ">
              Quick Links
            </span>

            <HiChevronRight className="
              w-4 h-4 text-gray-400
            " />

            <span className="
              font-semibold text-red-600
            ">
              Announcements & Notices
            </span>

          </nav>

        </div>
      </div>

      {/* MAIN CONTENT */}

      <section className="
        py-12 md:py-16
      ">

        <div className="
          container mx-auto px-4
        ">

          {/* PAGE HEADING */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-10"
          >

            <span className="
              text-red-600
              font-semibold
              uppercase
              tracking-[3px]
              text-sm
            ">
              University Updates
            </span>

            <h1 className="
              mt-4
              text-3xl md:text-5xl
              font-bold
              text-gray-900
              dark:text-white
            ">
              Announcements & Notices
            </h1>

            <p className="
              mt-4
              max-w-2xl
              text-gray-600
              dark:text-gray-400
              text-base md:text-lg
            ">
              Stay informed with the latest university
              announcements, official notices,
              circulars and academic calendars.
            </p>

          </motion.div>

          {/* TABS */}

          <AnnouncementsNoticesTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />

          {/* TAB CONTENT */}

          <AnnouncementsNoticesContentArea
            activeTab={activeTab}
          />

        </div>

      </section>
      

    </div>
     <Footer /></>
    
  );
};

export default AnnouncementsNotices;
