import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BookOpen, Compass, Globe } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import SectionBg from "../../../components/Animated/SectionBg";
import SplitHeading from "../../../components/Animated/SplitHeading";
import { campusMapImage, socialLinks } from "../homeData";

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  instagram: FaInstagram,
  youtube: FaYoutube,
  facebook: FaFacebookF,
  x: FaTwitter,
  website: Globe,
  blogs: BookOpen,
};


const CAMPUS_EXPLORER_URL = "https://campus-compass-sandip-university.vercel.app/";

export default function FindUsOnline() {
  const section = useRef(null);

  /* subtle entrance for the campus photo */
  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from("[data-campus]", {
        y: 40,
        scale: 0.96,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-campus]", start: "top 85%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      id="find-us"
      className="relative overflow-hidden bg-[#F4F1EC] py-16 dark:bg-[#0B0B0D] sm:py-24 lg:py-32"
    >
      <SectionBg variants={["grid", "rings", "noise"]} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* ---------- heading ---------- */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div>
            <span
              data-aos="fade-right"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C8102E] sm:text-sm"
            >
              <Compass className="h-4 w-4" /> Connect &amp; visit
            </span>
            <SplitHeading
              variant="chars"
              className="mt-3 text-[32px] font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
              parts={[
                { t: "Find us online" },
                { br: true },
                { t: "Find your way ", className: "text-slate-400 dark:text-slate-500" },
                { t: "around campus.", className: "text-[#C8102E]" },
              ]}
            />
          </div>
          <div
            data-aos="fade-left"
            className="max-w-md text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[17px]"
          >
            Follow Sandip University on your favourite platform, then take a virtual walk around our
            300+ acre campus before you visit.
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* ---------- left: social cards + stats ---------- */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {socialLinks.map((s, i) => {
                const Icon = ICONS[s.id];
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
                    data-aos-delay={i * 80}
                    className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-4 shadow-lg shadow-slate-900/5 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#C8102E]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] dark:border-white/10 dark:bg-white/5 sm:p-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${s.tone} transition-transform duration-500 group-hover:scale-x-100`}
                    />
                    <div className="flex items-start justify-between">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md transition duration-300 group-hover:rotate-6 group-hover:scale-110 sm:h-12 sm:w-12 ${s.tone}`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C8102E]" />
                    </div>
                    <div className="mt-3 text-[15px] font-bold text-slate-900 dark:text-white sm:mt-4 sm:text-[17px]">
                      {s.name}
                    </div>
                    <div className="line-clamp-2 text-[13px] leading-snug text-slate-600 dark:text-slate-300 sm:text-[14px]">
                      {s.line}
                    </div>
                    <div className="mt-1 truncate text-[12px] font-medium text-slate-400 dark:text-slate-500 sm:text-[13px]">
                      {s.handle}
                    </div>
                  </a>
                );
              })}
            </div>

          </div>

          {/* ---------- right: campus photo + link to the campus explorer ---------- */}
          <div data-aos="fade-up" data-aos-delay="150" className="min-w-0 lg:col-span-7">
            <a
              data-campus
              href={CAMPUS_EXPLORER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Explore the Sandip University campus (opens in a new tab)"
              className="group relative block overflow-hidden lg:h-full rounded-3xl border border-white/70 bg-slate-800 shadow-2xl shadow-slate-900/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] focus-visible:ring-offset-2 dark:border-white/10 sm:rounded-[28px]"
            >
              <div className="relative aspect-[1859/846] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                <img
                  src={campusMapImage}
                  alt="Aerial view of the Sandip University campus"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/15 transition-opacity duration-500 group-hover:from-black/65" />

                <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:left-4 sm:top-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
                  <Compass className="h-3.5 w-3.5 text-[#FF5A70]" />
                  300+ acre campus
                </span>

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-3 p-4 sm:justify-end sm:p-7">
                  <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C8102E] px-6 py-3 text-sm font-bold text-white shadow-xl shadow-[#C8102E]/40 transition duration-300 group-hover:bg-[#A00C24] sm:w-auto sm:text-base">
                    Explore campus
                    <ArrowUpRight className="h-5 w-5 transition duration-300 group-hover:rotate-45" />
                  </span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}