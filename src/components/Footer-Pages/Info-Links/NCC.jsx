import { useMemo, useState } from "react";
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
  HiOutlineUserGroup,
  HiOutlineClipboardDocumentList,
  HiOutlineAcademicCap,
  HiOutlineCalendarDays,
  HiOutlineTrophy,
  HiOutlineFlag,
  HiOutlineBuildingOffice2,
  HiOutlinePhoto,
  HiOutlineArrowDownTray,
  HiOutlineDocumentText,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
  HiOutlineCheckCircle,
} from "react-icons/hi2";

import {
  nccTabs,
  nccHeroBadges,
  nccProfile,
  nccOfficers,
  nccEnrollment,
  nccExamResults,
  nccDownloadsByYear,
  nccAchievementPosters,
  nccCadetAchievements,
  nccParticipation,
  nccFacilities,
  nccGalleryAlbums,
} from "./data/nccData";

const imageModules = import.meta.glob(
  "../../../assets/images/ncc/**/*.{png,jpg,jpeg,webp,JPG,JPEG,PNG}",
  { eager: true, query: "?url", import: "default" }
);

const pdfModules = import.meta.glob("../../../assets/pdfs/ncc/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

const getNccImg = (relPath) => {
  if (!relPath) return null;
  const hit = Object.keys(imageModules).find((k) => k.endsWith(`/ncc/${relPath}`));
  return hit ? imageModules[hit] : null;
};

const getAlbumImages = (folder) =>
  Object.keys(imageModules)
    .filter((k) => k.includes(`/ncc/${folder}/`))
    .sort()
    .map((k) => imageModules[k]);

const getNccPdf = (fileName) => {
  const hit = Object.keys(pdfModules).find((k) => k.endsWith(`/${fileName}`));
  return hit ? pdfModules[hit] : null;
};

const TAB_ICONS = {
  profile: HiOutlineShieldCheck,
  officers: HiOutlineUserGroup,
  enrollments: HiOutlineClipboardDocumentList,
  results: HiOutlineAcademicCap,
  activities: HiOutlineCalendarDays,
  achievements: HiOutlineTrophy,
  participation: HiOutlineFlag,
  facilities: HiOutlineBuildingOffice2,
  gallery: HiOutlinePhoto,
  downloads: HiOutlineArrowDownTray,
};

const PdfGrid = ({ items }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((doc) => {
      const url = getNccPdf(doc.file);
      return (
        <div
          key={doc.file}
          className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50/70 p-4 transition-all hover:border-red-300 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-slate-800/40"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400">
              <HiOutlineDocumentText className="h-5 w-5" />
            </div>
            <div>
              {doc.badge && (
                <span className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  {doc.badge}
                </span>
              )}
              <h4 className="font-semibold leading-snug text-gray-900 dark:text-white">
                {doc.title}
              </h4>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-gray-200/70 pt-3 dark:border-slate-700/70">
            <a
              href={url || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700"
            >
              View PDF
              <HiOutlineArrowTopRightOnSquare className="h-3.5 w-3.5" />
            </a>
            <a
              href={url || undefined}
              download={doc.file}
              aria-label={`Download ${doc.title}`}
              title="Download PDF"
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2 text-gray-600 transition-colors hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-900 dark:text-gray-300"
            >
              <HiOutlineArrowDownTray className="h-4 w-4" />
            </a>
          </div>
        </div>
      );
    })}
  </div>
);

const SimpleTable = ({ title, columns, rows }) => (
  <div className="space-y-3">
    {title && (
      <h3 className="border-l-4 border-red-600 pl-3 text-lg font-bold text-gray-900 dark:text-white">
        {title}
      </h3>
    )}
    <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-slate-700">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-slate-700 dark:bg-slate-800">
              {columns.map((c) => (
                <th
                  key={c.key}
                  className="px-4 py-3.5 text-left font-bold text-gray-900 dark:text-white"
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-100 last:border-0 odd:bg-white even:bg-gray-50/50 dark:border-slate-800 dark:odd:bg-transparent dark:even:bg-slate-800/40"
              >
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className="px-4 py-3 text-gray-700 dark:text-gray-300"
                  >
                    {r[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const NCC = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [activityYear, setActivityYear] = useState(nccDownloadsByYear[0].year);
  const [downloadYear, setDownloadYear] = useState(nccDownloadsByYear[0].year);
  const [wingFilter, setWingFilter] = useState("ALL");
  const [cadetSearch, setCadetSearch] = useState("");
  const [selectedAlbum, setSelectedAlbum] = useState(nccGalleryAlbums[0].id);
  const [lightbox, setLightbox] = useState(null);

  const nccLogo = getNccImg("ncc-logo.png");
  const profileBanner = getNccImg("ncc-profile.png");
  const flyerImg = getNccImg(nccEnrollment.flyerImage);

  const filteredCadets = useMemo(() => {
    const q = cadetSearch.trim().toLowerCase();
    return nccParticipation.cadets.filter((c) => {
      if (wingFilter !== "ALL" && c.wing !== wingFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.rank.toLowerCase().includes(q) ||
        c.year.toLowerCase().includes(q)
      );
    });
  }, [wingFilter, cadetSearch]);

  const activeAlbumObj =
    nccGalleryAlbums.find((a) => a.id === selectedAlbum) || nccGalleryAlbums[0];
  const activeAlbumPhotos = useMemo(
    () => getAlbumImages(activeAlbumObj.folder),
    [activeAlbumObj.folder]
  );

  const currentActivityData =
    nccDownloadsByYear.find((y) => y.year === activityYear) ||
    nccDownloadsByYear[0];
  const currentDownloadData =
    nccDownloadsByYear.find((y) => y.year === downloadYear) ||
    nccDownloadsByYear[0];

  return (
    <>
      <SEO {...seoData.ncc} />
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
            className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[3px] text-white">
                <HiOutlineShieldCheck className="h-4 w-4" />
                Motto: Unity and Discipline
              </span>
              <h1 className="mt-5 text-4xl font-bold text-white md:text-5xl">
                Support Services: NCC Army Wing
              </h1>
              <p className="mt-3 text-base text-white/85">
                Sandip University • National Cadet Corps (7 Maharashtra BN NCC,
                Nashik)
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {nccHeroBadges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {nccLogo && (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-3 shadow-xl md:h-28 md:w-28">
                <img
                  src={nccLogo}
                  alt="NCC Army Wing Crest"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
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
            <span className="text-gray-500 dark:text-gray-400">Explore</span>
            <HiChevronRight className="h-4 w-4 text-gray-400" />
            <span className="font-semibold text-red-600">NCC Army Wing</span>
          </nav>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <section className="bg-gray-50 py-12 dark:bg-slate-950 md:py-16">
        <div className="container mx-auto px-4">
          {/* QUICK NAVIGATION TABS */}
          <div className="mb-10 rounded-2xl border border-gray-200 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div
              role="tablist"
              aria-label="NCC Quick Navigation"
              className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible md:pb-0"
            >
              {nccTabs.map((tab) => {
                const Icon = TAB_ICONS[tab.id] || HiOutlineShieldCheck;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-red-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-red-50 hover:text-red-600 dark:text-gray-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10">
            {/* PANEL 1: PROFILE */}
            {activeTab === "profile" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-10"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    Army Wing — Sandip University, Nashik
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    Profile of NCC
                  </h2>
                </div>

                {/* Intro + Image */}
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Introduction of NCC Division / Wing in the University
                    </h3>
                    {nccProfile.introParagraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                  {profileBanner && (
                    <div className="lg:col-span-5">
                      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md dark:border-slate-800">
                        <img
                          src={profileBanner}
                          alt="NCC Army Wing Profile"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Unit Details */}
                <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 dark:border-slate-800 dark:bg-slate-800/40">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Unit Details
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {nccProfile.unitDetails.map((u) => (
                      <div
                        key={u.label}
                        className="rounded-xl border border-gray-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
                      >
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-red-600">
                          {u.label}
                        </span>
                        <span className="mt-1 block font-semibold text-gray-900 dark:text-white">
                          {u.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {nccProfile.unitEstablishment}
                  </p>
                </div>

                {/* History */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Brief History of NCC
                  </h3>
                  {nccProfile.history.map((p, i) => (
                    <p
                      key={i}
                      className="text-sm leading-relaxed text-gray-600 dark:text-gray-300"
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {/* Motto & Oath */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/80 to-white p-6 dark:border-red-900/40 dark:from-red-950/30 dark:to-slate-900">
                    <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase text-white">
                      NCC Motto
                    </span>
                    <h4 className="mt-4 text-2xl font-extrabold text-red-700 dark:text-red-400">
                      “{nccProfile.motto}”
                    </h4>
                    <p className="mt-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                      {nccProfile.mottoAdopted}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-bold uppercase text-white dark:bg-slate-700">
                      NCC Oath
                    </span>
                    <p className="mt-4 text-sm italic leading-relaxed text-gray-700 dark:text-gray-300">
                      “{nccProfile.oath}”
                    </p>
                  </div>
                </div>

                {/* Flag / Symbol + NCC Day */}
                <div className="flex flex-col items-center gap-6 rounded-2xl border border-gray-200 bg-gray-50/60 p-6 dark:border-slate-800 dark:bg-slate-800/40 md:flex-row">
                  {nccLogo && (
                    <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900">
                      <img
                        src={nccLogo}
                        alt="NCC Tri-Colour Crest"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        NCC Symbol / Flag
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                        {nccProfile.flagText}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-red-600 dark:text-red-400">
                        NCC Day
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {nccProfile.nccDayText}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Aims & Objectives */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      NCC Aim
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {nccProfile.aims.map((a) => (
                        <li
                          key={a}
                          className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300"
                        >
                          <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-gray-200 p-6 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Objectives of NCC
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {nccProfile.objectives.map((o) => (
                        <li
                          key={o}
                          className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300"
                        >
                          <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pledge EN + HI */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 dark:border-slate-800 dark:bg-slate-800/40">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Pledge
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                      “{nccProfile.pledgeEn}”
                    </p>
                  </div>
                  <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6 dark:border-slate-800 dark:bg-slate-800/40">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      प्रतिज्ञा
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                      {nccProfile.pledgeHi}
                    </p>
                  </div>
                </div>

                {/* NCC Song */}
                <div className="rounded-2xl border border-red-100 bg-gradient-to-r from-red-50/60 via-white to-red-50/60 p-6 text-center dark:border-slate-800 dark:from-slate-800/60 dark:via-slate-900 dark:to-slate-800/60 md:p-8">
                  <span className="text-xs font-bold uppercase tracking-[3px] text-red-600">
                    Official Anthem
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white">
                    NCC Song — हम सब भारतीय हैं
                  </h3>
                  <div className="mx-auto mt-5 max-w-xl space-y-1.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                    {nccProfile.nccSong.map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* PANEL 2: OFFICERS */}
            {activeTab === "officers" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    NCC Army Wing — Sandip University
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    NCC Officers
                  </h2>
                </div>

                <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
                  {nccOfficers.map((off) => {
                    const src = getNccImg(off.image);
                    return (
                      <div
                        key={off.name}
                        className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/60 text-center shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="aspect-[4/4] w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
                          {src && (
                            <img
                              src={src}
                              alt={off.name}
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {off.name}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-red-600 dark:text-red-400">
                            {off.role}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* PANEL 3: ENROLLMENTS */}
            {activeTab === "enrollments" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-10"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      Admissions &amp; Standards
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                      NCC Enrollments
                    </h2>
                  </div>

                  <a
                    href={nccEnrollment.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-red-700"
                  >
                    NCC Registration Form
                    <HiOutlineArrowTopRightOnSquare className="h-4 w-4" />
                  </a>
                </div>

                {flyerImg && (
                  <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-gray-200 shadow-sm dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({ src: flyerImg, caption: "NCC Admission Flyer" })
                      }
                      className="block w-full"
                    >
                      <img
                        src={flyerImg}
                        alt="NCC Admission Flyer"
                        loading="lazy"
                        className="w-full object-contain"
                      />
                    </button>
                  </div>
                )}

                <SimpleTable
                  title="NCC Army Boys & Girls Year Wise Enrollment"
                  columns={[
                    { key: "year", label: "Year" },
                    { key: "y1", label: "First Year" },
                    { key: "y2", label: "Second Year" },
                    { key: "y3", label: "Third Year" },
                    { key: "total", label: "Total" },
                  ]}
                  rows={nccEnrollment.yearWise}
                />

                <SimpleTable
                  title="Year Wise Rank Allotment (2023–26)"
                  columns={[
                    { key: "sr", label: "Sr. No." },
                    { key: "rank", label: "Rank" },
                    { key: "name", label: "Name of the Cadets" },
                  ]}
                  rows={nccEnrollment.rankAllotment}
                />

                <SimpleTable
                  title="Examination Result Year Wise"
                  columns={[
                    { key: "sr", label: "Sr. No." },
                    { key: "cert", label: "Certificate" },
                    { key: "y2425", label: "Year 2024-25" },
                    { key: "y2526", label: "Year 2025-26" },
                    { key: "total", label: "Total" },
                  ]}
                  rows={nccEnrollment.examSummary}
                />

                <SimpleTable
                  title="Physical Standards for NCC (SD/SW) Enrollment"
                  columns={[
                    { key: "sr", label: "Sr. No." },
                    { key: "gender", label: "Gender" },
                    { key: "height", label: "Height" },
                    { key: "chest", label: "Chest" },
                    { key: "weight", label: "Weight" },
                  ]}
                  rows={nccEnrollment.physicalStandards}
                />

                <div className="grid gap-8 lg:grid-cols-2">
                  <SimpleTable
                    title="PPT Standards — (SD) Boys Enrollment"
                    columns={[
                      { key: "sr", label: "Sr." },
                      { key: "test", label: "Name of Test" },
                      { key: "excellent", label: "Excellent" },
                      { key: "good", label: "Good" },
                      { key: "satisfy", label: "Satisfy" },
                    ]}
                    rows={nccEnrollment.pptBoys}
                  />
                  <SimpleTable
                    title="PPT Standards — (SW) Girls Enrollment"
                    columns={[
                      { key: "sr", label: "Sr." },
                      { key: "test", label: "Name of Test" },
                      { key: "excellent", label: "Excellent" },
                      { key: "good", label: "Good" },
                      { key: "satisfy", label: "Satisfy" },
                    ]}
                    rows={nccEnrollment.pptGirls}
                  />
                </div>

                <SimpleTable
                  title="CEE Pattern for NCC Enrollment"
                  columns={[
                    { key: "sr", label: "Sr No" },
                    { key: "questions", label: "No of Question" },
                    { key: "type", label: "Question Type" },
                    { key: "marksPerQ", label: "Marks per Question" },
                    { key: "total", label: "Total Marks" },
                  ]}
                  rows={nccEnrollment.ceePattern}
                />
              </motion.div>
            )}

            {/* PANEL 4: EXAM RESULTS */}
            {activeTab === "results" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    Examination Certificate
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    Examination Results
                  </h2>
                </div>
                <PdfGrid items={nccExamResults} />
              </motion.div>
            )}

            {/* PANEL 5: ACTIVITIES CONDUCTED */}
            {activeTab === "activities" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      Social Service &amp; Community Development
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                      Activities Conducted
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {nccDownloadsByYear.map((y) => (
                      <button
                        key={y.year}
                        onClick={() => setActivityYear(y.year)}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                          activityYear === y.year
                            ? "bg-red-600 text-white"
                            : "border border-gray-300 bg-white text-gray-700 hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-200"
                        }`}
                      >
                        {y.year}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-base font-bold text-gray-900 dark:text-white">
                    Activity Reports ({currentActivityData.year})
                  </h3>
                  <PdfGrid items={currentActivityData.pdfs} />
                </div>

                {currentActivityData.events.map((ev) => (
                  <div
                    key={ev.title}
                    className="space-y-4 rounded-2xl border border-gray-200 bg-gray-50/50 p-6 dark:border-slate-800 dark:bg-slate-800/30"
                  >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {ev.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                      {ev.description}
                    </p>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                      {ev.images.map((imgRel, idx) => {
                        const src = getNccImg(imgRel);
                        if (!src) return null;
                        return (
                          <button
                            key={imgRel}
                            type="button"
                            onClick={() =>
                              setLightbox({
                                src,
                                caption: `${ev.title} (${idx + 1})`,
                              })
                            }
                            className="group aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-slate-700 dark:bg-slate-800"
                          >
                            <img
                              src={src}
                              alt={`${ev.title} ${idx + 1}`}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* PANEL 6: ACHIEVEMENTS */}
            {activeTab === "achievements" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-10"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    Roll of Honour
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    Cadet Achievements
                  </h2>
                </div>

                {/* Posters */}
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  {nccAchievementPosters.map((p) => {
                    const src = getNccImg(p.file);
                    if (!src) return null;
                    return (
                      <button
                        key={p.file}
                        type="button"
                        onClick={() => setLightbox({ src, caption: p.alt })}
                        className="group overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-sm dark:border-slate-800 dark:bg-slate-800"
                      >
                        <img
                          src={src}
                          alt={p.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/4] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Cadet Achievement Cards */}
                <div className="grid gap-5 md:grid-cols-2">
                  {nccCadetAchievements.map((c) => {
                    const src = c.image ? getNccImg(c.image) : null;
                    return (
                      <div
                        key={c.name}
                        className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-gray-50/60 p-5 sm:flex-row dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        {src ? (
                          <img
                            src={src}
                            alt={c.name}
                            loading="lazy"
                            decoding="async"
                            className="h-28 w-28 shrink-0 rounded-xl object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
                            <HiOutlineTrophy className="h-10 w-10" />
                          </div>
                        )}
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {c.name}
                          </h3>
                          <ul className="mt-2 space-y-1.5">
                            {c.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-start gap-2 text-xs leading-relaxed text-gray-600 dark:text-gray-300"
                              >
                                <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* PANEL 7: PARTICIPATION */}
            {activeTab === "participation" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      {nccParticipation.date}
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                      {nccParticipation.heading}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex gap-1.5">
                      {[
                        ["ALL", "All (31)"],
                        ["SD", "SD Boys"],
                        ["SW", "SW Girls"],
                      ].map(([id, label]) => (
                        <button
                          key={id}
                          onClick={() => setWingFilter(id)}
                          className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                            wingFilter === id
                              ? "bg-red-600 text-white"
                              : "border border-gray-300 bg-white text-gray-700 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-300"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="relative">
                      <HiOutlineMagnifyingGlass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={cadetSearch}
                        onChange={(e) => setCadetSearch(e.target.value)}
                        placeholder="Search cadet..."
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-800 focus:border-red-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-gray-200 sm:w-56"
                      />
                    </div>
                  </div>
                </div>

                <SimpleTable
                  columns={[
                    { key: "sr", label: "Sr. No." },
                    { key: "wing", label: "SD / SW" },
                    { key: "rank", label: "Rank" },
                    { key: "name", label: "Name of Cadet" },
                    { key: "year", label: "NCC Year" },
                  ]}
                  rows={filteredCadets}
                />
              </motion.div>
            )}

            {/* PANEL 8: PHYSICAL FACILITIES */}
            {activeTab === "facilities" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    Training Infrastructure
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    Physical Facilities
                  </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {nccFacilities.map((f) => {
                    const src =
                      getNccImg(f.image) ||
                      (f.fallback ? getNccImg(f.fallback) : null);
                    return (
                      <button
                        key={f.title}
                        type="button"
                        onClick={() =>
                          src && setLightbox({ src, caption: f.title })
                        }
                        className="group overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden bg-gray-100 dark:bg-slate-800">
                          {src && (
                            <img
                              src={src}
                              alt={f.title}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            {f.title}
                          </h3>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* PANEL 9: PHOTO GALLERY */}
            {activeTab === "gallery" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                    11 Event Albums
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                    Gallery &amp; Events
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {nccGalleryAlbums.map((album) => (
                    <button
                      key={album.id}
                      onClick={() => setSelectedAlbum(album.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        selectedAlbum === album.id
                          ? "bg-red-600 text-white"
                          : "border border-gray-300 bg-gray-50 text-gray-700 hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-300"
                      }`}
                    >
                      {album.title}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {activeAlbumPhotos.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src,
                          caption: `${activeAlbumObj.title} (${i + 1} / ${activeAlbumPhotos.length})`,
                        })
                      }
                      className="group aspect-[4/3] overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-slate-800 dark:bg-slate-800"
                    >
                      <img
                        src={src}
                        alt={`${activeAlbumObj.title} ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PANEL 10: DOWNLOADS */}
            {activeTab === "downloads" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-red-600">
                      Official Reports &amp; Circulars
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
                      Downloads PDF
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {nccDownloadsByYear.map((y) => (
                      <button
                        key={y.year}
                        onClick={() => setDownloadYear(y.year)}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                          downloadYear === y.year
                            ? "bg-red-600 text-white"
                            : "border border-gray-300 bg-white text-gray-700 hover:border-red-600 hover:text-red-600 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-200"
                        }`}
                      >
                        {y.year}
                      </button>
                    ))}
                  </div>
                </div>

                <PdfGrid items={currentDownloadData.pdfs} />
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-slate-950 p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 p-2 text-white transition-colors hover:bg-red-600"
            >
              <HiOutlineXMark className="h-6 w-6" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            {lightbox.caption && (
              <p className="py-2.5 text-center text-sm font-medium text-white/90">
                {lightbox.caption}
              </p>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default NCC;
