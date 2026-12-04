import { useEffect, useState } from "react";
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
  HiOutlinePhoto,
  HiOutlineMagnifyingGlassPlus,
  HiOutlineXMark,
  HiChevronLeft,
} from "react-icons/hi2";

const galleryModules = import.meta.glob(
  "../../../assets/images/ugc-gallery/*.jpg",
  { eager: true, query: "?url", import: "default" }
);

const galleryPhotos = Array.from({ length: 7 }, (_, i) => {
  const fileName = `ugc-img-${i + 1}.jpg`;
  const hit = Object.keys(galleryModules).find((k) => k.endsWith(`/${fileName}`));
  return {
    id: i + 1,
    src: hit ? galleryModules[hit] : null,
    alt: `UGC Gallery Sandip University — Photo ${i + 1}`,
  };
}).filter((item) => item.src);

const UGCGallery = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % galleryPhotos.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  const currentPhoto =
    activeIndex !== null ? galleryPhotos[activeIndex] : null;

  return (
    <>
      <SEO {...seoData.ugcGallery} />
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
              <HiOutlinePhoto className="h-4 w-4" />
              Recognition &amp; Milestones
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              UGC Gallery
            </h1>
            <p className="mt-4 max-w-2xl text-white/85">
              Moments from UGC inspections, recognitions, academic milestones
              and campus highlights at Sandip University.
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
              Quick Links
            </span>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold text-red-600">UGC Gallery</span>
          </nav>
        </div>
      </div>

      {/* GALLERY GRID */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-gray-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                Official Photo Archive
              </span>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                UGC Gallery
              </h2>
            </div>
            <Link
              to="/ugc-notices"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"
            >
              View UGC Notices &amp; Compliance
              <HiChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-sm font-semibold text-white">
                    Photo {String(photo.id).padStart(2, "0")} /{" "}
                    {String(galleryPhotos.length).padStart(2, "0")}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white shadow-md">
                    <HiOutlineMagnifyingGlassPlus className="h-5 w-5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] max-w-5xl flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute -top-12 right-0 rounded-full bg-white/15 p-2 text-white transition-colors hover:bg-red-600"
            >
              <HiOutlineXMark className="h-6 w-6" />
            </button>

            <div className="relative flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + galleryPhotos.length) %
                      galleryPhotos.length
                  )
                }
                aria-label="Previous photo"
                className="mr-3 rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-red-600"
              >
                <HiChevronLeft className="h-6 w-6" />
              </button>

              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                className="max-h-[78vh] max-w-[78vw] rounded-2xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % galleryPhotos.length)
                }
                aria-label="Next photo"
                className="ml-3 rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-red-600"
              >
                <HiChevronRight className="h-6 w-6" />
              </button>
            </div>

            <p className="mt-3 text-sm font-medium text-white/85">
              UGC Gallery — {activeIndex + 1} of {galleryPhotos.length}
            </p>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default UGCGallery;
