import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../Header/Header";
import SEO from "../../SEO/SEO";
import seoData from "../../SEO/seoData";
import Footer from "../../Footer";
import heroImage from "../../../assets/images/IMG_0862.webp";

import {
  HiOutlineHome,
  HiChevronRight,
  HiChevronDown,
  HiOutlineQuestionMarkCircle,
  HiOutlineMagnifyingGlass,
  HiOutlineArrowTopRightOnSquare,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineXMark,
} from "react-icons/hi2";

import { faqCategories } from "./data/faqData";

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState(faqCategories[0].id);
  const [openKey, setOpenKey] = useState(`${faqCategories[0].id}-0`);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!q) return [];
    const hits = [];
    for (const cat of faqCategories) {
      cat.items.forEach((item, idx) => {
        if (
          item.q.toLowerCase().includes(q) ||
          item.a.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q)
        ) {
          hits.push({
            key: `${cat.id}-${idx}`,
            categoryTitle: cat.title,
            ...item,
          });
        }
      });
    }
    return hits;
  }, [q]);

  const currentCat =
    faqCategories.find((c) => c.id === activeCategory) || faqCategories[0];

  const displayedItems = q
    ? searchResults
    : currentCat.items.map((item, idx) => ({
        key: `${currentCat.id}-${idx}`,
        categoryTitle: currentCat.title,
        ...item,
      }));

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setOpenKey(`${catId}-0`);
  };

  return (
    <>
      <SEO {...seoData.faq} />
      <Header />

      {/* HERO */}
      <section
        className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.64), rgba(0,0,0,0.64)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
              <HiOutlineQuestionMarkCircle className="h-4 w-4" />
              Quick Answers for Students
            </span>
            <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-white/85">
              Find clear answers on admissions, fees, scholarships, hostels,
              canteen, international admissions, placements, transport and
              student support.
            </p>

            {/* GLOBAL SEARCH ACROSS ALL 88 FAQS */}
            <div className="relative mt-7 max-w-xl">
              <HiOutlineMagnifyingGlass className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search across all 88 questions (e.g., scholarship, hostel, bus, visa)..."
                className="w-full rounded-2xl border border-white/20 bg-white py-3.5 pl-12 pr-10 text-sm text-gray-900 shadow-xl placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  <HiOutlineXMark className="h-4 w-4" />
                </button>
              )}
            </div>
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
            <span className="font-semibold text-red-600">FAQs</span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* CATEGORY SIDEBAR / MOBILE PILLS */}
            {!q && (
              <aside className="lg:col-span-4 xl:col-span-3">
                <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-2 hidden px-3 pt-2 text-xs font-bold uppercase tracking-wider text-gray-400 lg:block">
                    Categories ({faqCategories.length})
                  </div>
                  <div
                    role="tablist"
                    aria-label="FAQ Categories"
                    className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
                  >
                    {faqCategories.map((cat) => {
                      const isActive = cat.id === activeCategory;
                      return (
                        <button
                          key={cat.id}
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleCategoryChange(cat.id)}
                          className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                            isActive
                              ? "bg-red-600 text-white shadow-md"
                              : "text-gray-700 hover:bg-red-50 hover:text-red-600 dark:text-gray-300 dark:hover:bg-slate-800"
                          }`}
                        >
                          <span>{cat.title}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs ${
                              isActive
                                ? "bg-white/20 text-white"
                                : "bg-gray-100 text-gray-600 dark:bg-slate-800 dark:text-gray-400"
                            }`}
                          >
                            {cat.items.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>
            )}

            {/* ACCORDION LIST */}
            <div className={q ? "lg:col-span-12" : "lg:col-span-8 xl:col-span-9"}>
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-4 dark:border-slate-800">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      {q ? "Search Results" : "Category"}
                    </span>
                    <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
                      {q
                        ? `Found ${displayedItems.length} matching question${
                            displayedItems.length === 1 ? "" : "s"
                          }`
                        : currentCat.title}
                    </h2>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {displayedItems.map((item, index) => {
                    const isOpen = openKey === item.key;
                    return (
                      <div
                        key={item.key}
                        className={`overflow-hidden rounded-2xl border transition-colors ${
                          isOpen
                            ? "border-red-300 bg-red-50/30 dark:border-red-900/60 dark:bg-slate-800/60"
                            : "border-gray-200 bg-gray-50/40 hover:border-gray-300 dark:border-slate-800 dark:bg-slate-800/30"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setOpenKey(isOpen ? null : item.key)
                          }
                          className="flex w-full items-start justify-between gap-4 p-5 text-left"
                        >
                          <div className="space-y-1">
                            {q && (
                              <span className="inline-block rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                                {item.categoryTitle}
                              </span>
                            )}
                            <div className="flex items-start gap-3">
                              <span className="mt-0.5 text-xs font-bold text-red-600">
                                Q{index + 1}.
                              </span>
                              <span className="font-semibold text-gray-900 dark:text-white">
                                {item.q}
                              </span>
                            </div>
                          </div>

                          <HiChevronDown
                            className={`mt-1 h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-red-600" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22 }}
                            >
                              <div className="border-t border-gray-200/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-gray-600 dark:border-slate-700/70 dark:text-gray-300">
                                <p>{item.a}</p>

                                {item.link && item.link.to && (
                                  <Link
                                    to={item.link.to}
                                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                                  >
                                    {item.link.label}
                                    <HiChevronRight className="h-3.5 w-3.5" />
                                  </Link>
                                )}

                                {item.link && item.link.href && (
                                  <a
                                    href={item.link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                                  >
                                    {item.link.label}
                                    <HiOutlineArrowTopRightOnSquare className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  {displayedItems.length === 0 && (
                    <p className="rounded-2xl border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500 dark:border-slate-700">
                      No questions matched “{query}”. Try another keyword or
                      browse by category.
                    </p>
                  )}
                </div>
              </div>

              {/* STILL HAVE QUESTIONS CTA */}
              <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#7a0c12] to-[#a1121b] p-6 text-center sm:flex-row sm:text-left md:p-8">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Still have questions?
                  </h3>
                  <p className="mt-1 text-sm text-white/85">
                    Reach our admission support desk (10:00 AM – 6:00 PM) in
                    English, Hindi or Marathi.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <a
                    href="tel:18002122714"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-red-700 transition-colors hover:bg-gray-100"
                  >
                    <HiOutlinePhone className="h-4 w-4" />
                    1800-212-2714
                  </a>
                  <a
                    href="mailto:info@sandipuniversity.edu.in"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <HiOutlineEnvelope className="h-4 w-4" />
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default FAQ;
