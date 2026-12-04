import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import "swiper/css";

import SectionBg from "../../../components/Animated/SectionBg";
import SplitHeading from "../../../components/Animated/SplitHeading";
import {
  featuredTestimonials,
  studentJourneys,
} from "../../Placement/tabs/groups/successStories/data/videoTestimonials";
import extractYouTubeId from "../../Placement/tabs/groups/successStories/utils/extractYouTubeId";
import VideoModal from "../../Placement/tabs/groups/successStories/components/VideoModal";

gsap.registerPlugin(ScrollTrigger);

/* Videos come from Placements > Success Stories & Activities, so there is a single
   source of truth (videoTestimonials.js). Only these YouTube IDs are shown in the
   slider (8-10 max); everything else is reached through the "View more" button. */
const SLIDER_VIDEO_IDS = [
  "b3ZpFtjw8no", // Godrej internship - Aerospace
  "r_Oc_41OBZQ", // Mega Job Fair 2026 - student testimonial
  "qPf_Xp0cNvI", // Mega Job Fair 2026 - HR review
  "yfr2f2nIcKM", // CSE placements 2026
  "gJSs3eOgKYs", // B.Pharm - Mylan
  "gCCjRIOuHUQ", // B.Pharmacy - Viatris
  "_q2k6rtZyP0", // MBA - SBI General Insurance
  "1Orn4modge8", // MBA - Home First
  "p7QhZhoP7M4", // Design internship
  "oBfqRDSQFHU", // GATE 2025 - AIR 2352
];

const VIEW_MORE_LINK = "/placement?tab=success-stories#placement-tabs";

const allVideos = [...featuredTestimonials, ...studentJourneys]
  .map((v) => ({ ...v, id: extractYouTubeId(v.url) }))
  .filter((v) => v.id);

export default function AchieversSection({ videoIds = SLIDER_VIDEO_IDS }) {
  const section = useRef(null);
  const swiperRef = useRef(null);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const sliderVideos = useMemo(
    () => videoIds.map((id) => allVideos.find((v) => v.id === id)).filter(Boolean),
    [videoIds],
  );
  const remaining = Math.max(allVideos.length - sliderVideos.length, 0);

  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- entrance: hand-drawn arrow draws itself ---- */
  useLayoutEffect(() => {
    const el = section.current;
    if (!el || reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from("[data-doodle]", {
        strokeDashoffset: 260,
        duration: 1.4,
        ease: "power2.inOut",
        delay: 0.4,
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [reduceMotion]);

  const syncEdge = (s) => setEdge({ start: s.isBeginning, end: s.isEnd });

  return (
    <section
      ref={section}
      id="achievers"
      className="relative overflow-hidden bg-[#FAF8F5] py-24 dark:bg-[#0B0B0D] lg:py-32"
    >
      <SectionBg variants={["dots", "noise"]} />
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-4xl">
          <SplitHeading
            variant="rise"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-6xl"
            parts={[
              { t: "Where hard work" },
              { br: true },
              { t: "gets its " },
              { t: "moment.", className: "text-[#C8102E]" },
            ]}
          />

          {/* hand-drawn note + arrow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 top-0 hidden w-44 -rotate-6 text-left lg:block xl:-right-10"
          >
            <div
              data-aos="fade-left"
              data-aos-delay="900"
              className="text-[22px] italic leading-tight text-slate-700 dark:text-slate-200"
              style={{ fontFamily: "'Caveat', 'Segoe Script', 'Bradley Hand', cursive" }}
            >
              our students,
              <br />
              our pride
            </div>
            <svg viewBox="0 0 120 80" className="mt-1 h-16 w-28 text-slate-700 dark:text-slate-200" fill="none">
              <path
                data-doodle
                d="M8 8 C 50 6, 96 22, 100 66 M100 66 l-11 -12 M100 66 l12 -9"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ strokeDasharray: 260 }}
              />
            </svg>
          </div>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="250"
          className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-slate-600 dark:text-slate-300"
        >
          Placement wins, student journeys and campus moments, in their own words. Watch the stories
          that make Sandip University proud.
        </div>
      </div>

      {/* ---------- video slider ---------- */}
      <div data-aos="fade-up" data-aos-delay="150" className="relative z-10 mx-auto mt-14 max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-5 flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Previous videos"
            disabled={edge.start}
            onClick={() => swiperRef.current?.slidePrev()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition hover:border-[#C8102E] hover:text-[#C8102E] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-300 disabled:hover:text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next videos"
            disabled={edge.end}
            onClick={() => swiperRef.current?.slideNext()}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 shadow-sm transition hover:border-[#C8102E] hover:text-[#C8102E] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-300 disabled:hover:text-slate-800 dark:border-white/15 dark:bg-white/5 dark:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <Swiper
          modules={[Autoplay, A11y]}
          onSwiper={(s) => {
            swiperRef.current = s;
            syncEdge(s);
          }}
          onSlideChange={syncEdge}
          onReachBeginning={syncEdge}
          onReachEnd={syncEdge}
          autoplay={
            reduceMotion ? false : { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }
          }
          speed={600}
          spaceBetween={20}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2.1, spaceBetween: 22 },
            1024: { slidesPerView: 3, spaceBetween: 26 },
          }}
          className="!pb-4"
        >
          {sliderVideos.map((video) => (
            <SwiperSlide key={video.id} className="!h-auto">
              <button
                type="button"
                onClick={() => setActiveVideoId(video.id)}
                aria-label={`Play video: ${video.title}`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white text-left shadow-lg shadow-slate-900/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-[#15151A]"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-200 dark:bg-zinc-800">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C8102E] text-white shadow-lg shadow-black/30 transition duration-300 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-slate-900 dark:text-white">
                    {video.title}
                  </h3>
                </div>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ---------- view more ---------- */}
        <div className="mt-10 flex flex-col items-center gap-3">
          <Link
            to={VIEW_MORE_LINK}
            className="group inline-flex items-center gap-2 rounded-full bg-[#C8102E] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-[#C8102E]/30 transition hover:-translate-y-0.5 hover:bg-[#a60d26]"
          >
            View More
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          {remaining > 0 && (
            <span className="text-sm text-slate-500 dark:text-slate-400">
              many more success stories &amp; student journeys
            </span>
          )}
        </div>
      </div>

      <VideoModal videoId={activeVideoId} onClose={() => setActiveVideoId(null)} />
    </section>
  );
}
