import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, Pause, Play } from "lucide-react";
import SplitHeading from "../../../components/Animated/SplitHeading";
import HeroEnquiryForm from "./HeroEnquiryForm";
import { heroVideos } from "../homeData";
import { ADMISSIONS_OPEN_TEXT } from "../../../utils/siteConfig";
import AnnouncementsSection from "../../../pages/Home/sections/AnnouncementsSection";

/* ─────────────────────────────────────────────────────────────
   TEXT FOR EACH VIDEO
   Same order as `heroVideos` in homeData — 1st entry shows with the
   1st video, 2nd with the 2nd, and so on. If there are more videos
   than entries, the text list repeats from the start.
   heading: { t: "text" } is a piece of text, { br: true } is a line break
   exams (optional): list of exam cards shown under the subtitle
     code     – short exam name, e.g. "SU-DAT"
     stream   – programme area, e.g. "Design"
     aptitude – what the test covers
     date     – date shown on screen
     iso      – same date as YYYY-MM-DD (for screen readers / SEO)
   ───────────────────────────────────────────────────────────── */
const HERO_SLIDES_TEXT = [
  {
    badge: "Online exam dates announced",
    heading: [{ t: "SUAT 2027" }],
    subtitle: "Sandip University Aptitude Test",
    examsLabel: "Online exam dates",
    exams: [
      {
        code: "SU-DAT",
        stream: "Design",
        aptitude: "Creative Aptitude",
        date: "06 Feb 2027",
        iso: "2027-02-06",
      },
      {
        code: "SU-LAT",
        stream: "Law",
        aptitude: "Legal Aptitude",
        date: "13 Feb 2027",
        iso: "2027-02-13",
      },
      {
        code: "SU-MAT",
        stream: "Management",
        aptitude: "Management Aptitude",
        date: "30 Jan 2027",
        iso: "2027-01-30",
      },
    ],
  },
  {
    badge: "Admissions open for 2026-27",
    heading: [{ t: "NAAC A GRADE" }, { br: true }, { t: "University" }],
    subtitle: "National Assessment and Accreditation Council",
  },
];

/* ─────────────────────────────────────────────────────────────
   SPACE FOR THE HEADER (TopBar + Navbar sit on top of the hero)
   The header is taller on some screen sizes, so the hero text needs
   more top padding there or it slides under the menu:
     < 768px      : TopBar (2 rows) + Navbar (logo + hamburger)
     768–1279px   : TopBar (2 rows) + Navbar (logo row + 2 menu rows)
     1280–1529px  : TopBar (1 row)  + Navbar (logo row + menu rows)
     >= 1530px    : TopBar (1 row)  + Navbar (single row)
   If you change the header height, adjust these values.
   ───────────────────────────────────────────────────────────── */
const HEADER_SPACE = "pt-52 md:pt-64 xl:pt-56 min-[1530px]:pt-40";

/* Left padding keeps the text clear of the round quick-action buttons
   (FloatingAction) that sit on the left edge from 426px up. */
const SIDE_SPACE = "pl-6 pr-6 min-[426px]:pl-20 sm:pr-8 lg:pr-12 2xl:pl-12";

/* One video (or its poster image if the video cannot play). */
function VideoSlide({ item, slideIndex, paused, staticMode, onDone }) {
  const ref = useRef(null);
  const [fallback, setFallback] = useState(staticMode);

  // play / pause
  useEffect(() => {
    const v = ref.current;
    if (!v || fallback) return;
    v.muted = true;
    if (paused) {
      v.pause();
    } else {
      const p = v.play();
      if (p && p.catch) p.catch(() => setFallback(true));
    }
  }, [paused, fallback]);

  // safety timer: move on after maxSeconds (or 7 s when only the poster shows)
  useEffect(() => {
    if (paused || staticMode) return undefined;
    const seconds = fallback ? 7 : item.maxSeconds ?? 15;
    const t = setTimeout(() => onDone(slideIndex), seconds * 1000);
    return () => clearTimeout(t);
  }, [paused, fallback, staticMode, item, slideIndex, onDone]);

  return (
    <div className="absolute inset-0">
      {fallback ? (
        <img src={item.poster} alt="" className="h-full w-full object-cover" />
      ) : (
        <video
          ref={ref}
          src={item.src}
          poster={item.poster}
          muted
          playsInline
          autoPlay
          preload="auto"
          onEnded={() => onDone(slideIndex)}
          onError={() => setFallback(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

/* Exam date cards — compact rows on phones, three cards side by side from 640px. */
function ExamCards({ label, exams }) {
  return (
    <div className="mt-6">
      {label && (
        <p className="mb-3 text-sm font-semibold text-white/80">{label}</p>
      )}
      <ul className="grid max-w-2xl gap-2 sm:grid-cols-3 sm:gap-3">
        {exams.map((exam) => (
          <li
            key={exam.code}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md sm:block sm:px-4 sm:py-3.5"
          >
            <div>
              <p className="text-base font-bold leading-tight">
                {exam.code}
                <span className="font-medium text-white/70"> · {exam.stream}</span>
              </p>
              <p className="mt-0.5 hidden text-sm text-white/70 sm:block">
                {exam.aptitude}
              </p>
            </div>
            <p className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-rose-200 sm:mt-2.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <time dateTime={exam.iso}>{exam.date}</time>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // only advance if the slide that asked is still the current one
  const advance = useCallback(
    (from) => setIndex((i) => (i === from ? (i + 1) % heroVideos.length : i)),
    []
  );

  // text that belongs to the video currently playing
  const text = HERO_SLIDES_TEXT[index % HERO_SLIDES_TEXT.length];

  // fade/slide for the text when the video changes
  const textMotion = reduce
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -16 },
      };

  return (
    <section
      aria-label="Welcome to Sandip University"
      className="relative z-10 overflow-hidden rounded-b-[32px] bg-[#0B192C] text-white lg:rounded-b-[0px]"
    >
      {/* ---------- two videos sliding one after another ---------- */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: reduce ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }}
          >
            <VideoSlide
              item={heroVideos[index]}
              slideIndex={index}
              paused={paused}
              staticMode={!!reduce}
              onDone={advance}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* readability overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/90 via-[#0B192C]/50 to-[#0B192C]/20" />
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0B192C]/80 to-transparent" />

      {/* ---------- content ---------- */}
      <div
        className={`relative z-10 mx-auto grid min-h-[640px] max-w-7xl items-center gap-10 pb-40 lg:min-h-screen lg:grid-cols-12 lg:pb-44 ${HEADER_SPACE} ${SIDE_SPACE}`}
      >
        <div className="lg:col-span-7">
          {/* text changes with the video — min-height is sized for the tallest
              slide (SUAT with exam cards) so the buttons don't jump */}
          <div className="min-h-[370px] sm:min-h-[340px] lg:min-h-[350px]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                {...textMotion}
                transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  {text.badge}
                </span>

                <SplitHeading
                  key={`heading-${index}`}
                  as="h1"
                  variant="chars"
                  trigger="load"
                  delay={0.15}
                  className="mt-6 text-[42px] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-[66px]"
                  parts={text.heading}
                />

                {text.subtitle && (
                  <div className="mt-4 text-xl font-medium text-white/90 sm:text-2xl">
                    <span className="text-rose-200">{text.subtitle}</span>
                  </div>
                )}

                {text.exams && text.exams.length > 0 && (
                  <ExamCards label={text.examsLabel} exams={text.exams} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div data-aos="fade-up" data-aos-delay="850" className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/https://suat-apply.sandipuniversity.edu.in/"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#C8102E] px-7 py-3.5 text-base font-bold shadow-xl shadow-black/30 transition hover:bg-[#A00C24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Apply Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/programs"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 text-base font-bold backdrop-blur-md transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Programs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* which video is playing */}
          <div className="mt-10 flex items-center gap-2" role="tablist" aria-label="Hero videos">
            {heroVideos.map((v, i) => (
              <button
                key={v.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show video ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  i === index ? "w-12 bg-[#C8102E]" : "w-6 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ---------- transparent enquiry form ---------- */}
        <div
          data-aos="fade-left"
          data-aos-delay="400"
          className="w-full max-w-md justify-self-start lg:col-span-5 lg:justify-self-end"
        >
          {/* <HeroEnquiryForm /> */}
        </div>
      </div>

      {/* pause / play */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="absolute bottom-28 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/40 backdrop-blur-md transition hover:bg-black/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-white lg:bottom-32 lg:right-8"
      >
        {paused ? <Play className="h-4 w-4 fill-white" /> : <Pause className="h-4 w-4 fill-white" />}
      </button>
      <div className="absolute inset-x-0 bottom-10 z-20 lg:bottom-0">
        <AnnouncementsSection />
      </div>
    </section>
  );
}