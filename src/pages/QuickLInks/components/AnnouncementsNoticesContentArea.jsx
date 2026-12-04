
import { motion, AnimatePresence } from "framer-motion";


import {
  HiOutlineDocumentText,
  HiOutlineCalendarDays,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

import {
  announcementsData,
  academicCalendarsData,
  abcPortal,
} from "../data/announcementsData";

// ==========================================
// LOAD PDF FILES FROM SRC/ASSETS/PDFS/NOTICE
// ==========================================

const pdfFiles = import.meta.glob(
  "/src/assets/pdfs/notice/*.pdf",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const AnnouncementsNoticesContentArea = ({ activeTab }) => {

  // ==========================================
  // GET PDF URL
  // ==========================================

const getPdfUrl = (item) => {
  const pdfEntry = Object.entries(pdfFiles).find(
    ([path]) =>
      path.split("/").pop().toLowerCase() ===
      item.file.trim().toLowerCase()
  );

  if (!pdfEntry) {
    console.error("PDF not found:", item.file);
    return null;
  }

  return pdfEntry[1];
};

  // ==========================================
  // ANNOUNCEMENTS & NOTICES
  // ==========================================

  return (
    <AnimatePresence mode="wait">

      {activeTab === "notices" && (

        <motion.section
          key="notices"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
        >

          {/* Heading */}

          <div className="mb-7">

            <h2 className="
              text-2xl md:text-3xl
              font-bold text-gray-900
              dark:text-white
            ">
              Announcements & Notices
            </h2>

            <p className="
              mt-2 text-gray-500
              dark:text-gray-400
            ">
              Latest university announcements,
              official notices and circulars.
            </p>

          </div>

          {/* Notice List */}

          <div className="space-y-3">

            {announcementsData.map((item, index) => {

              const pdfUrl = getPdfUrl(item);

              return (

                <motion.a
                  key={item.file}
                  href={pdfUrl || undefined}
                  target="_blank"
                  rel="noopener noreferrer"

                  onClick={(e) => {
                    if (!pdfUrl) {
                      e.preventDefault();
                      console.error(
                        `PDF not found: ${item.file}`
                      );
                    }
                  }}

                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.025, 0.3),
                  }}

                  className="
                    group flex items-start gap-4
                    p-4 md:p-5 rounded-xl
                    border border-gray-200
                    bg-white hover:bg-gray-50
                    hover:border-red-300
                    hover:shadow-md
                    dark:bg-slate-900
                    dark:border-slate-700
                    dark:hover:bg-slate-800
                    transition-all duration-300
                  "
                >

                  {/* PDF Icon */}

                  <div className="
                    flex-shrink-0 p-3
                    rounded-lg bg-red-50
                    text-red-600
                    dark:bg-red-950/40
                    dark:text-red-400
                  ">
                    <HiOutlineDocumentText
                      className="w-6 h-6"
                    />
                  </div>

                  {/* Notice Details */}

                  <div className="flex-1 min-w-0">

                    <div className="
                      flex flex-wrap items-center
                      gap-2 mb-1
                    ">

                      <span className="
                        text-xs font-bold
                        uppercase tracking-wide
                        text-red-600
                      ">
                        {item.type}
                      </span>

                      {item.isNew && (
                        <span className="
                          px-2 py-0.5 rounded-full
                          text-[10px] font-bold
                          bg-red-100 text-red-600
                          dark:bg-red-950
                          dark:text-red-400
                        ">
                          NEW
                        </span>
                      )}

                    </div>

                    <h3 className="
                      text-sm md:text-base
                      font-semibold
                      text-gray-800
                      dark:text-gray-100
                      leading-relaxed
                      group-hover:text-red-600
                      transition-colors
                    ">
                      {item.title}
                    </h3>

                  </div>

                  {/* External Link Icon */}

                  <HiOutlineArrowTopRightOnSquare
                    className="
                      w-5 h-5 flex-shrink-0 mt-2
                      text-gray-400
                      group-hover:text-red-600
                    "
                  />

                </motion.a>

              );

            })}

            {/* ABC PORTAL */}

            <div className="
              p-5 rounded-xl
              border border-gray-200
              bg-gray-50
              dark:bg-slate-900
              dark:border-slate-700
            ">

              <div className="
                flex items-center
                flex-wrap gap-3
              ">

                <span className="
                  font-bold text-gray-800
                  dark:text-white
                ">
                  Circular:
                </span>

                <span className="
                  text-gray-700
                  dark:text-gray-300
                ">
                  {abcPortal.title}
                </span>

                <a
                  href={abcPortal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    text-red-600
                    font-semibold
                    hover:underline
                  "
                >
                  Visit ABC Portal
                </a>

              </div>

            </div>

          </div>

        </motion.section>

      )}

      {/* ======================================
          ACADEMIC CALENDARS
      ====================================== */}

      {activeTab === "calendars" && (

        <motion.section
          key="calendars"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
        >

          {/* Heading */}

          <div className="mb-7">

            <h2 className="
              text-2xl md:text-3xl
              font-bold text-gray-900
              dark:text-white
            ">
              Academic Calendars
            </h2>

            <p className="
              mt-2 text-gray-500
              dark:text-gray-400
            ">
              Academic schedules and semester-wise
              calendars for A.Y. 2026-27.
            </p>

          </div>

          {/* Calendar List */}

          <div className="
            grid grid-cols-1
            md:grid-cols-2 gap-4
          ">

            {academicCalendarsData.map((item, index) => {

              const pdfUrl = getPdfUrl(item);

              return (

                <motion.a
                  key={item.file}
                  href={pdfUrl || undefined}
                  target="_blank"
                  rel="noopener noreferrer"

                  onClick={(e) => {
                    if (!pdfUrl) {
                      e.preventDefault();
                      console.error(
                        `PDF not found: ${item.file}`
                      );
                    }
                  }}

                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.08,
                  }}

                  className="
                    group flex items-center gap-4
                    p-5 rounded-xl
                    border border-gray-200
                    bg-white hover:border-red-300
                    hover:shadow-lg
                    dark:bg-slate-900
                    dark:border-slate-700
                    dark:hover:bg-slate-800
                    transition-all duration-300
                  "
                >

                  {/* Calendar Icon */}

                  <div className="
                    flex-shrink-0 p-3
                    rounded-lg bg-red-50
                    text-red-600
                    dark:bg-red-950/40
                    dark:text-red-400
                  ">
                    <HiOutlineCalendarDays
                      className="w-7 h-7"
                    />
                  </div>

                  {/* Calendar Details */}

                  <div className="flex-1">

                    <h3 className="
                      font-semibold
                      text-gray-800
                      dark:text-white
                      text-sm md:text-base
                      leading-relaxed
                      group-hover:text-red-600
                    ">
                      {item.title}
                    </h3>

                    <span className="
                      text-xs text-gray-500
                      mt-2 inline-block
                    ">
                      View Academic Calendar
                    </span>

                  </div>

                  {/* External Link */}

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

        </motion.section>

      )}

    </AnimatePresence>
  );
};

export default AnnouncementsNoticesContentArea;
