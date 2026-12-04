import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import mediaCoverageImages from "./data/mediaCoverageData";

const PER_PAGE = 12; // images per page — change as you like

// page numbers with "…" gaps: 1 … 4 5 6 … 10
const pageList = (current, total) => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("…");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("…");
  pages.push(total);
  return pages;
};

/* ---------------- Popup (lightbox) ---------------- */
const Lightbox = ({ images, index, onClose, onPrev, onNext }) => {
  const startX = useRef(null);

  // keyboard: Esc / ← / →  + lock page scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const img = images[index];
  const navBtn =
    "absolute top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-[#C8102E] focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Media coverage image"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4 sm:p-10"
      onClick={onClose}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current == null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        startX.current = null;
        if (dx < -50) onNext();
        else if (dx > 50) onPrev();
      }}
    >
      {/* close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-[#C8102E]"
      >
        <X className="h-6 w-6" />
      </button>

      {/* counter */}
      <div className="absolute left-4 top-6 text-sm font-semibold text-white/80">
        {index + 1} / {images.length}
      </div>

      {/* image */}
      <img
        key={img.id}
        src={img.src}
        alt={`Media coverage ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] max-w-full rounded-lg bg-white object-contain shadow-2xl"
      />

      {/* prev / next */}
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className={`${navBtn} left-2 sm:left-6`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className={`${navBtn} right-2 sm:right-6`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}
    </div>,
    document.body
  );
};

/* ---------------- Grid + pagination ---------------- */
const MediaCoverage = () => {
  const images = mediaCoverageImages;
  const total = images.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const [page, setPage] = useState(1);
  const [openIndex, setOpenIndex] = useState(null); // index in the full list
  const topRef = useRef(null);

  const start = (page - 1) * PER_PAGE;
  const pageImages = images.slice(start, start + PER_PAGE);

  const goToPage = (p) => {
    if (p < 1 || p > totalPages || p === page) return;
    setPage(p);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(() => setOpenIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % total), [total]);

  // keep the grid on the page of the image being viewed in the popup
  useEffect(() => {
    if (openIndex == null) return;
    const p = Math.floor(openIndex / PER_PAGE) + 1;
    if (p !== page) setPage(p);
  }, [openIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!total) {
    return <p className="py-10 text-center text-gray-500">No media coverage added yet.</p>;
  }

  const pageBtn =
    "grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-semibold transition";

  return (
    <div ref={topRef} className="scroll-mt-28">
      {/* uniform grid — every card is the same size */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {pageImages.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setOpenIndex(start + i)}
            aria-label={`Open media coverage ${start + i + 1}`}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C8102E] dark:border-slate-700 dark:bg-slate-800"
          >
            <img
              src={img.src}
              alt={`Media coverage ${start + i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 grid place-items-center bg-black/0 transition group-hover:bg-black/40">
              <span className="grid h-12 w-12 scale-75 place-items-center rounded-full bg-white text-[#C8102E] opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                <ZoomIn className="h-5 w-5" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Media coverage pages"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            aria-label="Previous page"
            className={`${pageBtn} bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-800 dark:text-gray-200`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {pageList(page, totalPages).map((p, i) =>
            p === "…" ? (
              <span key={`gap-${i}`} className="px-1 text-gray-400">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                onClick={() => goToPage(p)}
                aria-current={p === page ? "page" : undefined}
                className={`${pageBtn} ${
                  p === page
                    ? "bg-[#C8102E] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-800 dark:text-gray-200 dark:hover:bg-slate-700"
                }`}
              >
                {p}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            aria-label="Next page"
            className={`${pageBtn} bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-800 dark:text-gray-200`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}

      {openIndex != null && (
        <Lightbox images={images} index={openIndex} onClose={close} onPrev={prev} onNext={next} />
      )}
    </div>
  );
};

export default MediaCoverage;