import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronsRight, MapPin, Minus, Plus } from "lucide-react";

import SectionBg from "../../../components/Animated/SectionBg";
import faqs from "../TestimonialsFAQ/faqData";
import placedGlobally from "../placedGloballyData";
import { news } from "../homeData";

const DATE_TONES = ["bg-[#C8102E]", "bg-[#0B192C]", "bg-emerald-600"];

export default function VoicesSection() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="voices"
      className="relative overflow-hidden bg-white py-16 dark:bg-[#0F0F13] sm:py-24 lg:py-32"
    >
      <SectionBg variants={["dots", "noise"]} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-aos="fade-down"
            className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E] dark:border-[#C8102E]/30 dark:bg-[#C8102E]/10 sm:px-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
            Insights &amp; FAQs
          </span>
        </div>

        {/* ---------- full-width: students placed globally ---------- */}
        <div
          data-aos="fade-up"
          className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B192C] to-[#123B61] px-5 py-7 text-white shadow-2xl shadow-[#0B192C]/30 bg-white-keep sm:mt-12 sm:rounded-[32px] sm:p-10"
        >
          <div className="text-center">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5A70] sm:text-xs">
              Alumni success
            </div>
            <h3 className="mt-1 text-[26px] font-extrabold leading-tight sm:text-4xl">
              Our Students Placed Globally
            </h3>
          </div>

          {/* mobile: swipeable row · tablet: 3 columns · desktop: 6 columns */}
          <div className="-mx-5 mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-9 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5 lg:gap-5 [&::-webkit-scrollbar]:hidden">
            {placedGlobally.map((p, i) => (
              <figure
                key={p.id}
                data-aos="fade-up"
                data-aos-delay={i * 80}
                className="group w-[46%] min-w-0 shrink-0 snap-start overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 min-[480px]:w-[36%] sm:w-auto"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-slate-700">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute left-2 top-2 inline-flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full bg-[#C8102E] px-2 py-0.5 text-[10px] font-bold text-white shadow-md sm:left-3 sm:top-3 sm:max-w-[calc(100%-1.5rem)] sm:px-2.5 sm:py-1 sm:text-[11px]">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{p.location}</span>
                  </span>
                </div>
                <figcaption className="p-3 sm:p-4">
                  <div className="text-[15px] font-bold leading-snug sm:text-base">{p.name}</div>
                  <div className="mt-0.5 text-[13px] leading-snug text-white/70 sm:text-sm">{p.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* swipe hint — phones only */}
          <div className="mt-3 flex items-center justify-center gap-1 text-[11px] font-semibold text-white/60 sm:hidden">
            Swipe to see more <ChevronsRight className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* ---------- side by side: latest news + FAQ ---------- */}
        <div className="mt-8 grid items-start gap-10 sm:mt-10 lg:grid-cols-2 lg:gap-12">
          <div
            data-aos="fade-up"
            className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-[#15151A] sm:rounded-[32px] sm:p-8"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] sm:text-xs">
              Latest news
            </div>
            <h3 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">
              Campus highlights
            </h3>
            <ul className="mt-4 divide-y divide-slate-100 dark:divide-white/10 sm:mt-5">
              {news.map((n, i) => (
                <li
                  key={n.title}
                  data-aos="fade-up"
                  data-aos-delay={150 + i * 100}
                  className="flex gap-3 py-4 sm:gap-4"
                >
                  <div
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl text-center text-white sm:h-16 sm:w-16 ${
                      DATE_TONES[i % DATE_TONES.length]
                    }`}
                  >
                    <div>
                      <div className="text-lg font-extrabold leading-none sm:text-xl">{n.day}</div>
                      <div className="mt-0.5 text-[9px] font-bold tracking-widest sm:text-[10px]">{n.month}</div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[15px] font-bold leading-snug text-slate-900 dark:text-white sm:text-base">
                      {n.title}
                    </div>
                    <div className="mt-0.5 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                      {n.text}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div data-aos="fade-up" className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C8102E] dark:border-[#C8102E]/30 dark:bg-[#C8102E]/10 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
              FAQ
            </span>
            <h3 className="mt-3 text-[26px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:mt-4 sm:text-4xl">
              Frequently asked questions
            </h3>
            <div className="mt-2 text-[15px] text-slate-600 dark:text-slate-300 sm:text-[16px]">
              Everything you need to know before taking admission.
            </div>

            <div className="mt-6 space-y-3 sm:mt-7">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={f.id}
                    data-aos="fade-up"
                    data-aos-delay={i * 80}
                    className={`overflow-hidden rounded-2xl border bg-white transition-colors dark:bg-[#15151A] ${
                      isOpen
                        ? "border-[#C8102E]/40 shadow-lg shadow-[#C8102E]/5"
                        : "border-slate-200 dark:border-white/10"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${f.id}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/50 sm:gap-4 sm:px-6 sm:py-5"
                    >
                      <span className="min-w-0 text-[15px] font-bold leading-snug text-slate-900 dark:text-white sm:text-[17px]">
                        {f.question}
                      </span>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-rose-50 text-[#C8102E] dark:bg-[#C8102E]/15">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-${f.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300 sm:px-6 sm:pb-5 sm:text-[16px]">
                            {f.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}