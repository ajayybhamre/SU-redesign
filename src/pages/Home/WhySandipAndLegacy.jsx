
import { useState } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
=======
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";


import handsOnImage from "../../assets/images/hands-on-training.jpg";
import researchImage from "../../assets/images/research-grants.jpg";
import campus2Image from "../../assets/images/campus-2.webp";


// Three images and three short points, all taken from the earlier Why Sandip content.
const slides = [
  { image: handsOnImage, alt: "Hands-on industrial skill training at Sandip University" },
  { image: researchImage, alt: "Research grants and innovation projects at Sandip University" },
  { image: campus2Image, alt: "Sandip University 300+ Acre Campus Infrastructure" },
];

const paragraph =
  "Outcome-based practical training in advanced laboratories designed with direct input from corporate tech leaders and research organizations, on a lush green campus in Nashik.";

const points = [
  "100+ Hands-On Lab Hours Per Semester",
  "₹5 Crore+ Active Research Funding",
  "300+ Acres Lush Green Campus",
];

export default function WhySandipAndLegacy() {
  const [i, setI] = useState(0);
  const prev = () => setI((n) => (n === 0 ? slides.length - 1 : n - 1));
  const next = () => setI((n) => (n + 1) % slides.length);

  return (
    <div id="why-choose-us">
      <section id="why-sandip" className="hp-section hp-bg-stone" aria-labelledby="why-heading">
        <div className="hp-wrap">
        <header className="hp-head" data-reveal>
          <p className="hp-eyebrow">Why Sandip University?</p>
          <h2 id="why-heading" className="hp-h2">
            Empowering future leaders <span className="hp-red">with excellence.</span>
          </h2>
        </header>
        <div className="hp-why">
          <div className="hp-why__slider" aria-roledescription="carousel" aria-label="Why Sandip University" data-reveal>
            <img key={i} src={slides[i].image} alt={slides[i].alt} loading="lazy" />
            <div className="hp-why__ctrl">
              <button type="button" className="hp-iconbtn" onClick={prev} aria-label="Previous image">
                <ChevronLeft aria-hidden="true" />
              </button>
              <span className="hp-why__dots" aria-hidden="true">
                {slides.map((s, k) => (
                  <span key={s.image} className={k === i ? "is-active" : undefined} />
                ))}
              </span>
              <button type="button" className="hp-iconbtn" onClick={next} aria-label="Next image">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hp-why__copy" data-stagger>
            <p className="hp-body">{paragraph}</p>
            <ul className="hp-why__points">
              {points.map((p) => (
                <li key={p}>
                  <CheckCircle2 aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </section>
    </div>
=======
const SLIDE_MS = 6500;

const featureSlides = [
  {
    num: "01",
    badge: "INDUSTRY INTEGRATION",
    title: "Hands-On Skill Development via Industry Training",
    desc: "Outcome-based practical training in advanced laboratories designed with direct input from corporate tech leaders and research organizations.",
    highlight: "100+ Hands-On Lab Hours Per Semester",
    image: handsOnImage,
    alt: "Hands-on industrial skill training at Sandip University",
  },
  {
    num: "02",
    badge: "GOVERNMENT RECOGNITION",
    title: "Awarded Prestigious Research Grants",
    desc: "State and central government funding supports faculty and student innovation projects across artificial intelligence, renewable energy, and bio-engineering.",
    highlight: "₹5 Crore+ Active Research Funding",
    image: researchImage,
    alt: "Research grants and innovation projects at Sandip University",
  },
  {
    num: "03",
    badge: "INCUBATION HUB",
    title: "Dedicated Innovation & Entrepreneurship Cell",
    desc: "Empowering student innovators with experienced mentorship, rapid prototyping facilities, patent filing assistance, and early seed-funding support.",
    highlight: "30+ Student Startups Incubated",
    image: aboutEntrance,
    alt: "Sandip University Innovation and Startup Incubation Cell",
  },
  {
    num: "04",
    badge: "WORKPLACE IMMERSION",
    title: "Compulsory Corporate & Research Internships",
    desc: "Corporate and research internships provide workplace exposure before graduation and help bridge academic learning with real-world industry demands.",
    highlight: "Corporate Internship Assistance",
    image: campus1Image,
    alt: "Corporate internship and workplace immersion",
  },
  {
    num: "05",
    badge: "GLOBAL EXPOSURE",
    title: "16+ MoUs with Global Universities",
    desc: "International student exchange programs, joint research initiatives, and global faculty interaction broaden horizons through collaboration with universities worldwide.",
    highlight: "Global Credit Transfer & Exchange Programs",
    image: whySandipGraduation,
    alt: "Global university partnerships and student graduation",
  },
  {
    num: "06",
    badge: "INFRASTRUCTURE",
    title: "State-of-the-Art Infrastructure & 300+ Acre Campus",
    desc: "The Nashik campus features smart classrooms, high-speed Wi-Fi, modern auditoriums, and sports facilities in a green campus environment.",
    highlight: "A Lush Green Campus",
    image: campus2Image,
    alt: "Sandip University campus infrastructure",
  },
  {
    num: "07",
    badge: "FUTURE-READY CURRICULA",
    title: "Outcome-Based Education for the Future",
    desc: "Future-ready academic frameworks connect learning outcomes with evolving industry needs and help nurture adaptable, ethically grounded professionals.",
    highlight: "Industry-Aligned Learning Framework",
    image: campus3Image,
    alt: "Future-ready academic curricula at Sandip University",
  },
  {
    num: "08",
    badge: "EMINENT FACULTY",
    title: "Experienced Faculty and Industry Mentors",
    desc: "Learn from accomplished faculty members and industry practitioners who bring academic knowledge, research experience, and practical insights into the classroom.",
    highlight: "Research and Industry-Focused Mentoring",
    image: aboutEntrance,
    alt: "Faculty and academic environment at Sandip University",
  },
  {
    num: "09",
    badge: "CAREER SUCCESS",
    title: "Placement Guidance & Career Support",
    desc: "Career-readiness support includes aptitude training, mock interviews, resume guidance, and opportunities to connect with recruiting organizations.",
    highlight: "Career Preparation and Placement Support",
    image: whySandipGraduation,
    alt: "Student graduation and career opportunities",
  },
];

export default function WhySandipAndLegacy() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const reduceMotion = useReducedMotion();

  const totalSlides = featureSlides.length;
  const current = featureSlides[activeSlide];
  const isPaused = isHovered || isPausedByUser || reduceMotion;

  const goToSlide = (index) => {
    setActiveSlide((index + totalSlides) % totalSlides);
  };

  const goNext = () => goToSlide(activeSlide + 1);
  const goPrevious = () => goToSlide(activeSlide - 1);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setTimeout(() => {
      setActiveSlide((currentIndex) => (currentIndex + 1) % totalSlides);
    }, SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [activeSlide, isPaused, totalSlides]);

  return (
    <section
      id="why-choose-us"
      aria-label="Why Sandip University"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative isolate overflow-hidden bg-[#FAF8F5] py-16 text-slate-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-white lg:py-24"
    >
      <style>{`
        @keyframes sun-why-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={current.image}
            src={current.image}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)] object-cover opacity-[0.12] blur-3xl dark:opacity-[0.08]"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/80 via-[#FAF8F5]/90 to-[#FAF8F5] dark:from-zinc-950/80 dark:via-zinc-950/90 dark:to-zinc-950" />
        <div
          className="absolute inset-0 opacity-[0.3] dark:opacity-[0.1]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(100,116,139,0.45) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 40%, black 10%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 40%, black 10%, transparent 75%)",
          }}
        />
        <div className="absolute -left-20 -top-24 h-[420px] w-[420px] rounded-full bg-[#C8102E]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 dark:border-zinc-800 md:flex-row md:items-end lg:mb-14">
          <div className="max-w-3xl">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C8102E] dark:border-red-900/40 dark:bg-red-950/40 dark:text-rose-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Why Sandip University?
            </motion.p>
            <motion.h2
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Empowering future leaders
              <span className="block font-serif font-normal italic text-[#C8102E] dark:text-[#FF5A70]">
                with excellence.
              </span>
            </motion.h2>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="mr-1 text-sm font-bold text-slate-400 dark:text-slate-500">
              <span className="text-base text-[#C8102E]">{current.num}</span>
              {" / "}
              {String(totalSlides).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => setIsPausedByUser((paused) => !paused)}
              aria-label={isPausedByUser ? "Resume autoplay" : "Pause autoplay"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:border-zinc-800 dark:bg-zinc-900 dark:text-slate-200"
            >
              {isPausedByUser ? (
                <Play className="h-4 w-4" />
              ) : (
                <Pause className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={goPrevious}
              aria-label="Previous feature"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:border-zinc-800 dark:bg-zinc-900 dark:text-slate-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next feature"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-md transition-colors hover:border-[#C8102E] hover:bg-[#C8102E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:border-zinc-800 dark:bg-zinc-900 dark:text-slate-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mb-10 h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
          <motion.div
            key={activeSlide}
            className="h-full origin-left bg-[#C8102E]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isPaused ? 0 : 1 }}
            transition={{ duration: isPaused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
          />
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                drag={reduceMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) goNext();
                  else if (info.offset.x > 60) goPrevious();
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-4xl font-black tracking-tight text-[#C8102E]">
                    {current.num}
                  </span>
                  <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-[#C8102E] dark:border-red-900/40 dark:bg-red-950/40 dark:text-rose-300">
                    {current.badge}
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                  {current.title}
                </h3>

                <p className="mb-6 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {current.desc}
                </p>

                <div className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C8102E]" />
                  <span className="text-sm font-bold sm:text-base">
                    {current.highlight}
                  </span>
                </div>

                <div className="mt-7">
                  <a
                    href="/admissions"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#C8102E] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#A80D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] focus-visible:ring-offset-2"
                  >
                    Explore Admissions
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-3 rounded-[36px] border border-dashed border-[#C8102E]/25" />
              <div className="group relative h-[300px] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-200 shadow-2xl dark:border-zinc-800 dark:bg-zinc-800 sm:h-[380px] lg:h-[440px]">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.alt}
                    initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/90 px-4 py-1.5 text-xs font-black text-[#C8102E] shadow-md backdrop-blur dark:bg-zinc-900/90">
                  FEATURE {current.num}
                </span>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/95 p-4 text-sm font-bold text-slate-900 shadow-xl backdrop-blur dark:bg-zinc-900/95 dark:text-white">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8102E]" />
                    {current.highlight}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Choose a university feature"
          className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9"
        >
          {featureSlides.map((feature, index) => {
            const isActive = index === activeSlide;

            return (
              <button
                key={feature.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Feature ${feature.num}: ${feature.title}`}
                onClick={() => goToSlide(index)}
                className={`group relative overflow-hidden rounded-xl border-2 bg-white text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:bg-zinc-900 ${
                  isActive
                    ? "border-[#C8102E] shadow-lg shadow-[#C8102E]/20"
                    : "border-slate-200 hover:border-slate-400 dark:border-zinc-800 dark:hover:border-zinc-600"
                }`}
              >
                <img
                  src={feature.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={`h-16 w-full object-cover transition-opacity duration-300 sm:h-20 ${
                    isActive ? "opacity-100" : "opacity-60 group-hover:opacity-90"
                  }`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                <span className="absolute bottom-2 left-2 text-xs font-black text-white">
                  {feature.num}
                </span>
                {isActive && !reduceMotion && (
                  <span
                    key={`progress-${activeSlide}`}
                    className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#C8102E]"
                    style={{
                      animation: `sun-why-progress ${SLIDE_MS}ms linear forwards`,
                      animationPlayState: isPaused ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>

  );
}
