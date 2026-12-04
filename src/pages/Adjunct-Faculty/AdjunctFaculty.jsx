import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles, Building2, ArrowDownAZ, ListOrdered } from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO/SEO";
import { adjunctFaculty, countryFlags } from "./data/adjunctFacultyData";

const seo = {
  title: "Adjunct Faculty | Sandip University",
  description:
    "Meet the international adjunct and visiting faculty of Sandip University from Poland, Qatar, Portugal, Philippines, Japan, USA and more.",
  keywords: "Adjunct Faculty, Visiting Professors, International Faculty, Sandip University",
  url: "https://www.sandipuniversity.edu.in/adjunct-faculty",
};

const countryCount = new Set(adjunctFaculty.map((f) => f.country.split(",").pop().trim())).size;

// Initial skeleton display time (ms) so the loading state is visible
const SKELETON_MS = 1400;

// "Prof. Dr. Rafał Czachor" -> "rafał czachor" for A–Z sorting
const sortKey = (name) =>
  name
    .replace(/^(prof\.?\s*)?(dr\.?\s*)?/i, "")
    .trim()
    .toLowerCase();

const initials = (name) =>
  name
    .replace(/^(prof\.?\s*)?(dr\.?\s*)?/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse bg-white dark:bg-[#201C18] rounded-2xl p-6 border border-stone-200/80 dark:border-stone-800 shadow-xs flex flex-col items-center"
    >
      <div className="w-28 h-28 rounded-full bg-stone-200 dark:bg-stone-700 mb-4" />
      <div className="h-5 w-3/4 rounded bg-stone-200 dark:bg-stone-700" />
      <div className="w-10 h-0.5 bg-stone-200 dark:bg-stone-700 rounded-full my-3" />
      <div className="h-6 w-1/2 rounded-full bg-stone-200 dark:bg-stone-700 mb-3" />
      <div className="h-3.5 w-5/6 rounded bg-stone-200 dark:bg-stone-700 mb-2" />
      <div className="h-3.5 w-2/3 rounded bg-stone-200 dark:bg-stone-700 mb-6" />
      <div className="h-4 w-1/3 rounded bg-stone-200 dark:bg-stone-700 mt-auto" />
    </div>
  );
}

function FacultyCard({ f, index }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const flag = countryFlags[f.country];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className="group bg-white dark:bg-[#201C18] rounded-2xl p-6 border border-stone-200/80 dark:border-stone-800 shadow-xs hover:shadow-md hover:border-[#C8102E]/40 transition-all duration-300 flex flex-col items-center text-center"
    >
      <div className="relative mb-4 w-28 h-28 rounded-full overflow-hidden border-4 border-[#FAF7F2] dark:border-[#2C2720] ring-2 ring-[#C8102E]/20 group-hover:ring-[#C8102E] transition-all duration-300 bg-stone-200 dark:bg-stone-700">
        {!loaded && !failed && <div className="absolute inset-0 animate-pulse bg-stone-200 dark:bg-stone-700" />}
        {failed ? (
          <div className="w-full h-full flex items-center justify-center bg-[#C8102E] text-white text-2xl font-bold">
            {initials(f.name)}
          </div>
        ) : (
          <img
            src={f.image}
            alt={f.name}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      <h2 className="text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-snug">{f.name}</h2>
      <div className="w-10 h-0.5 bg-[#C8102E] rounded-full my-3" />

      {f.designation && (
        <span className="inline-block px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 text-xs font-bold uppercase tracking-wider text-[#C8102E] dark:text-red-400 mb-3">
          {f.designation}
        </span>
      )}

      <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        <Building2 size={16} className="mt-0.5 flex-shrink-0 text-[#C8102E]" />
        <p className="text-left">
          {f.affiliation.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>

      <div className="mt-auto pt-4 flex items-center gap-2 text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
        {flag && (
          <img
            src={flag}
            alt=""
            loading="lazy"
            width="20"
            height="14"
            className="w-5 h-[14px] rounded-[2px] object-cover shadow-xs border border-stone-200/80 dark:border-stone-700"
          />
        )}
        {f.country}
      </div>
    </motion.article>
  );
}

export default function AdjunctFaculty() {
  const [sort, setSort] = useState("default");
  const [showSkeleton, setShowSkeleton] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSkeleton(false), SKELETON_MS);
    return () => clearTimeout(t);
  }, []);

  const list = useMemo(() => {
    if (sort === "az") {
      return [...adjunctFaculty].sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name)));
    }
    return adjunctFaculty;
  }, [sort]);

  const sortBtn = (active) =>
    `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
      active
        ? "bg-[#C8102E] text-white shadow-sm"
        : "bg-gray-100 dark:bg-[#201C18] text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-950/40 hover:text-[#C8102E]"
    }`;

  return (
    <>
      <SEO {...seo} />
      <Header />

      <main className="min-h-screen bg-[#FFFDF9] dark:bg-[#141210] font-sans antialiased selection:bg-[#C8102E] selection:text-white">
        {/* Banner */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF7F2] to-[#F5F0E6] dark:from-[#141210] dark:via-[#1A1815] dark:to-[#161412] pt-8 pb-12 border-b border-[#EAE3D7] dark:border-[#2C2720]">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-red-600/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

          <div className="max-w-[1500px] mx-auto px-6 sm:px-8 relative z-10">
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400 mb-6 flex-wrap"
            >
              <Link to="/" className="hover:text-[#C8102E] dark:hover:text-red-400 transition-colors">
                Home
              </Link>
              <ChevronRight size={14} className="text-gray-400" />
              <span className="text-[#C8102E] dark:text-red-400 font-semibold">Adjunct Faculty</span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#201C18] border border-amber-300/60 dark:border-amber-700/40 text-xs font-bold uppercase tracking-wider text-[#92400E] dark:text-amber-400 shadow-sm mb-4">
                <Sparkles size={14} className="text-amber-500" />
                <span>Sandip University • Adjunct Faculty</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1C1917] dark:text-[#F5F2EB] tracking-tight leading-tight mb-3">
                Adjunct Faculty
              </h1>
              <div className="w-16 h-1 bg-[#C8102E] rounded-full mb-4" />
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
                Distinguished academicians and industry leaders from around the world who enrich
                Sandip University with global perspectives.
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <span className="px-4 py-2 rounded-full bg-white dark:bg-[#201C18] border border-stone-200/80 dark:border-stone-800 text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] shadow-xs">
                  <span className="text-[#C8102E] dark:text-red-400">{adjunctFaculty.length}</span> Faculty Members
                </span>
                <span className="px-4 py-2 rounded-full bg-white dark:bg-[#201C18] border border-stone-200/80 dark:border-stone-800 text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] shadow-xs">
                  <span className="text-[#C8102E] dark:text-red-400">{countryCount}</span> Countries
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Faculty grid */}
        <div className="py-12 lg:py-16">
          <div className="max-w-[1500px] mx-auto px-6 sm:px-8">
            {/* Sort options */}
            <div className="flex items-center gap-2 mb-8 flex-wrap">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest pr-1">
                Sort by:
              </span>
              <button
                type="button"
                onClick={() => setSort("default")}
                aria-pressed={sort === "default"}
                className={sortBtn(sort === "default")}
              >
                <ListOrdered size={14} /> Default
              </button>
              <button
                type="button"
                onClick={() => setSort("az")}
                aria-pressed={sort === "az"}
                className={sortBtn(sort === "az")}
              >
                <ArrowDownAZ size={14} /> A – Z
              </button>
            </div>

            <div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
              aria-busy={showSkeleton}
            >
              {showSkeleton
                ? adjunctFaculty.map((f) => <SkeletonCard key={f.name} />)
                : list.map((f, index) => <FacultyCard key={f.name} f={f} index={index} />)}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
