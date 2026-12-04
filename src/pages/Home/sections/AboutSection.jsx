import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import QuickLinks from "../QuickLink/QuickLinks";
import AnnouncementsSection from "./AnnouncementsSection";
import SectionBg from "../../../components/Animated/SectionBg";
import SplitHeading from "../../../components/Animated/SplitHeading";
import CountUp from "../../../components/Animated/CountUp";
import { aboutImages, aboutStats } from "../homeData";

/* ---------- About text (edit here) ---------- */
const paragraphs = [
  "Sandip University is a thriving hub of 21st century higher education. It is a UGC-approved university in Nashik, Maharashtra, set in a picturesque, lush green, Wi-Fi enabled campus spanning 300+ acres, with cutting-edge infrastructure for a holistic student experience.",
  // "As one of the best private universities in Nashik, Maharashtra, Sandip University is attuned to the pulse of global educational standards and gives students an education that takes them places. Our placement cell trains students through mock interviews and helps them write a dynamic resume, preparing the students of today to become leaders of tomorrow on the global stage.",
];

// hands-on skill development highlights
const points = [
  "Industry exposure across a wide range of specialisations",
  "Subject-wise labs, value addition and global certification programmes",
  "Incubation cell for entrepreneurship and international collaborations",
  "100% placement assistance in the lap of nature",
];

export default function AboutSection() {
  const [open, setOpen] = useState(false);
  return (
    <section
      id="about"
      className="relative flow-root -mt-8 overflow-x-clip bg-[#FAF8F5] pb-16 pt-8 dark:bg-[#0B0B0D] sm:pb-24 lg:-mt-14 lg:pb-32 lg:pt-14"
    >
      <SectionBg variants={["dots", "noise"]} />

      {/* quick-link cards overlap the hero; the About background runs behind them */}
      {/* <QuickLinks /> */}

      {/* announcements slider sits on the About background */}
      <div className="mt-8 sm:mt-10 lg:mt-12">
        {/* <AnnouncementsSection /> */}
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-4 sm:gap-16 sm:px-8 lg:grid-cols-2 lg:px-12">
        {/* ---------- image: tilted photo over a pale shape ---------- */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          {/* pale shape — smaller tilt and offset on phones so it stays on screen */}
          <div
            data-aos="zoom-out-left"
            data-aos-delay="150"
            className="absolute inset-y-6 -right-2 left-6 rotate-2 rounded-[32px] bg-rose-100/90 dark:bg-[#C8102E]/15 sm:inset-y-8 sm:-right-4 sm:left-10 sm:rotate-3 sm:rounded-[44px]"
          />
          <div data-aos="fade-up" className="relative">
            <div className="-rotate-1 overflow-hidden rounded-[26px] border-4 border-white shadow-2xl shadow-slate-900/20 dark:border-white/10 sm:-rotate-2 sm:rounded-[36px] sm:border-[6px]">
              <div
                className="group relative aspect-[1423/909] w-full cursor-pointer"
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                onClick={() => setOpen((v) => !v)}
              >
                {aboutImages.map((src, i) => {
                  const shown = (i === 1) === open;
                  return (
                    <img
                      key={src}
                      src={src}
                      alt={i === 0 ? "Sandip University main building" : "Aerial view of Sandip University campus"}
                      loading="lazy"
                      draggable={false}
                      className="absolute inset-0 h-full w-full object-cover transition-all duration-[900ms] ease-out"
                      style={{
                        opacity: shown ? 1 : 0,
                        transform: shown ? "scale(1)" : i === 1 ? "scale(1.12)" : "scale(1.06)",
                        clipPath: i === 1 ? (open ? "inset(0 0 0 0)" : "inset(0 100% 0 0)") : "none",
                      }}
                    />
                  );
                })}
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md sm:bottom-4 sm:right-4 sm:px-3 sm:text-xs">
                  {open ? (
                    "Campus"
                  ) : (
                    <>
                      <span className="sm:hidden">Tap to explore</span>
                      <span className="hidden sm:inline">Hover to explore</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* floating badge */}
          <div
            data-aos="zoom-in"
            data-aos-delay="500"
            className="absolute -bottom-5 left-2 sm:-bottom-6 sm:-left-6"
          >
            <div className="rounded-2xl bg-white px-4 py-3 shadow-xl dark:bg-[#15151A] sm:px-5 sm:py-4">
              <div className="text-2xl font-extrabold leading-none text-[#C8102E] sm:text-3xl">300+</div>
              <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
                Acre green campus
              </div>
            </div>
          </div>
        </div>

        {/* ---------- text ---------- */}
        <div className="min-w-0">
          <span
            data-aos="fade-up"
            className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#C8102E] dark:border-[#C8102E]/30 dark:bg-[#C8102E]/10 sm:px-3.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
            About Sandip University
          </span>

          <SplitHeading
            variant="rise"
            className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:mt-5 sm:text-5xl sm:leading-[1.08]"
            parts={[
              { t: "Top Private University " },
              { t: "in India", className: "text-[#C8102E]" },
            ]}
          />

          <div className="mt-5 max-w-xl space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-6 sm:text-[16px]">
            {paragraphs.map((p, i) => (
              <p key={i} data-aos="fade-up" data-aos-delay={150 + i * 100}>
                {p}
              </p>
            ))}
          </div>

          <ul className="mt-5 space-y-3 sm:mt-6">
            {points.map((p, i) => (
              <li
                key={p}
                data-aos="fade-up"
                data-aos-delay={250 + i * 80}
                className="flex items-start gap-3 text-[15px] font-medium leading-snug text-slate-800 dark:text-slate-100 sm:text-[16px]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                {p}
              </li>
            ))}
          </ul>

          {/* stats — smaller numbers and padding on phones so "12,000+" fits */}
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-2 sm:mt-9 sm:gap-4">
            {aboutStats.map((s, i) => (
              <div
                key={s.label}
                data-aos="zoom-in"
                data-aos-delay={450 + i * 100}
                className="flex min-w-0 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white/80 px-1.5 py-3.5 text-center shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-4"
              >
                <CountUp
                  to={s.to}
                  suffix={s.suffix}
                  className="block whitespace-nowrap text-[19px] font-extrabold leading-tight text-[#C8102E] min-[400px]:text-[22px] sm:text-3xl"
                />
                <span className="mt-1 block text-[10px] font-semibold uppercase leading-tight tracking-wide text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-wider">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div data-aos="fade-up" data-aos-delay="700" className="mt-8 sm:mt-9">
            <Link
              to="/aboutus"
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8102E] px-7 py-3.5 font-bold text-white shadow-lg shadow-[#C8102E]/25 transition hover:bg-[#A00C24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/60 sm:inline-flex sm:w-auto"
            >
              Learn more about us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}