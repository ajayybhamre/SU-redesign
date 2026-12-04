import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { HiChevronDown, HiChevronUp } from "react-icons/hi2";

import studentPlacementImages from "./data/studentPlacementImages";
import Lightbox from "../../shared/Lightbox";

/*
  Uniform grid: every tile has the SAME width and height.

  TILE_RATIO    → shape of every tile ("aspect-[3/4]" portrait, "aspect-square", "aspect-[4/3]" landscape)
  FIT           → "contain": whole poster visible, empty space filled with a soft blurred copy
                  "cover"  : poster fills the tile completely (edges may be cropped)
  INITIAL_COUNT → how many posters show before the "View all" button
  The full poster is always shown when the tile is clicked (Lightbox).
*/
const TILE_RATIO = "aspect-[3/4]";
const FIT = "contain";
const INITIAL_COUNT = 15;

const StudentPlacementGallery = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const total = studentPlacementImages.length;
  const hasMore = total > INITIAL_COUNT;
  const visibleImages = showAll ? studentPlacementImages : studentPlacementImages.slice(0, INITIAL_COUNT);
  const remaining = total - INITIAL_COUNT;

  const openLightbox = (imageId) => {
    const index = studentPlacementImages.findIndex((img) => img.id === imageId);
    setActiveIndex(index);
  };

  const toggleShowAll = () => {
    if (showAll) {
      // Collapsing: bring the section back into view so the page doesn't jump far below it
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setShowAll((v) => !v);
  };

  return (
    <div ref={sectionRef} className="scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-10 text-center"
      >
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Celebrating Every Success
        </span>

        <h3 className="mt-4 text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
          Student Placement
        </h3>
      </motion.div>

      <div
        id="student-placement-grid"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5"
      >
        {visibleImages.map((img, i) => (
          <motion.button
            key={img.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (i % 10) * 0.04 }}
            viewport={{ once: true }}
            onClick={() => openLightbox(img.id)}
            aria-label={`Open student placement poster ${img.id}`}
            className={`
              group
              relative
              ${TILE_RATIO}
              w-full
              overflow-hidden
              rounded-xl
              bg-gray-100
              dark:bg-slate-800
              border
              border-gray-200
              dark:border-slate-700
              shadow-sm
              cursor-zoom-in
              transition-shadow
              duration-300
              hover:shadow-xl
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-red-600
              focus-visible:ring-offset-2
            `}
          >
            {/* Blurred backdrop fills the empty space when FIT = "contain" */}
            {FIT === "contain" && (
              <img
                src={img.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
              />
            )}

            <img
              src={img.src}
              alt={`Student placement ${img.id}`}
              loading="lazy"
              className={`
                relative
                h-full
                w-full
                ${FIT === "contain" ? "object-contain" : "object-cover object-top"}
                transition-transform
                duration-500
                group-hover:scale-105
              `}
            />

            {/* Hover hint */}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2 text-center text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Click to view
            </span>
          </motion.button>
        ))}
      </div>

      {/* View all / Show less */}
      {hasMore && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <p className="text-sm text-gray-500 dark:text-slate-400">
            Showing {visibleImages.length} of {total}
          </p>

          <button
            type="button"
            onClick={toggleShowAll}
            aria-expanded={showAll}
            aria-controls="student-placement-grid"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-red-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
          >
            {showAll ? (
              <>
                Show less
                <HiChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
              </>
            ) : (
              <>
                View all {remaining} more
                <HiChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Lightbox always gets the full list, so arrows move through every poster */}
      <Lightbox
        images={studentPlacementImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </div>
  );
};

export default StudentPlacementGallery;