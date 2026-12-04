
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Award, FileText, MessageCircle, BadgePercent, GraduationCap } from "lucide-react";
=======
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgePercent,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";

import bannerBg from "../assets/images/soet2.webp";

const ctaMetrics = [
  {
    icon: BookOpen,
    number: "100+",
    label: "Programs Offered",
    sub: "UG, PG, Ph.D. & diploma courses",
  },
  {
    icon: Users,
    number: "12,000+",
    label: "Active Students",
    sub: "A diverse campus community",
  },
  {
    icon: Award,
    number: "95%+",
    label: "Placement Rate",
    sub: "300+ corporate recruiters",
  },
];

const journey = [
  {
    icon: FileText,
    title: "Apply online",
    detail:
      "Fill in the application form and upload your marksheets. It takes about 10 minutes.",
  },
  {
    icon: MessageCircle,
    title: "Talk to a counsellor",
    detail:
      "Discuss programs, career paths, and campus life with an admissions counsellor.",
  },
  {
    icon: BadgePercent,
    title: "Check scholarships",
    detail:
      "Your merit and entrance scores are reviewed for scholarships and fee benefits.",
  },
  {
    icon: GraduationCap,
    title: "Confirm your seat",
    detail:
      "Pay the admission fee, submit your documents, and receive your enrollment number.",
  },
];

const streams = [
  "Engineering",
  "Computer Science",
  "Management",
  "Pharmacy",
  "Design",
  "Ph.D. & Research",
];

export default function CommunityCTA() {
  return (
    <section
      id="community-cta"
      aria-label="Be a Part of Something Bigger"

      className="hp-section hp-bg-stone"
    >
      <div className="hp-wrap">
        <header className="hp-head hp-head--split" data-reveal>
          <h2 className="hp-h2">
            Four steps from here <span className="hp-red">to your first day on campus.</span>
          </h2>
          <p className="hp-lead">
=======
      className="relative isolate overflow-hidden bg-[#F3F1EE] py-16 transition-colors duration-300 dark:bg-zinc-950 lg:py-24"
    >
      {/* Decorative background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-[420px] w-[420px] rounded-full bg-[#C8102E]/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(100,116,139,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.18) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "linear-gradient(to bottom, black, transparent 55%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10 grid items-end gap-5 lg:mb-14 lg:grid-cols-12">
          <h2 className="text-3xl font-black leading-[1.06] tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:col-span-7 lg:text-5xl">
            Four steps from here
            <span className="block font-semibold text-slate-500 dark:text-slate-400">
              to your first day on campus.
            </span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px] lg:col-span-5 lg:ml-auto">

            Admissions at Sandip University are simple and guided. Follow the
            steps on your admit card below, or choose a stream to explore
            programs first.
          </p>
        </header>


        <ol className="hp-steps" data-stagger>
          {journey.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="hp-steps__item">
                <span className="hp-num hp-steps__num">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="hp-steps__icon" aria-hidden="true" />
                <h3 className="hp-h3">{step.title}</h3>
                <p className="hp-body">{step.detail}</p>
              </li>
            );
          })}
        </ol>

        <div className="hp-banner" data-reveal>
          <img className="hp-banner__bg" src={bannerBg} alt="Sandip University Grand Campus" loading="lazy" />
          <div className="hp-banner__shade" />
          <div className="hp-banner__inner">
            <div className="hp-banner__copy">
              <p className="hp-status">
                <span className="hp-status__dot" aria-hidden="true" />
                Admissions open for 2026-27
              </p>
              <h3 className="hp-h2">
                Be a Part of <span className="hp-red">Something Bigger.</span>
              </h3>
              <p className="hp-lead">
                Take the first step towards your academic journey and explore
                world-class programs, global research initiatives, and a
                vibrant campus life at Sandip University.
              </p>
              <p className="hp-meta hp-banner__label">Not sure where to start? Browse by stream</p>
              <ul className="hp-chips hp-chips--flush">
                {streams.map((s) => (
                  <li key={s}>
                    <Link to="/academics" className="hp-chip">{s}</Link>
                  </li>
                ))}
              </ul>
              <div className="hp-banner__actions">
                <Link to="/apply" className="hp-btn hp-btn--primary">
                  Apply Now
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link to="/academics" className="hp-btn hp-btn--glass">
                  Explore Programs
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <dl className="hp-banner__metrics">
              {ctaMetrics.map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.label}>
                    <Icon aria-hidden="true" />
                    <dd className="hp-num">{m.number}</dd>
                    <dt>{m.label}</dt>
                    <dd className="hp-banner__sub">{m.sub}</dd>
                  </div>
                );
              })}
            </dl>
=======
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[30px] border border-slate-800 bg-slate-950 text-white shadow-2xl lg:rounded-[44px]"
        >
          {/* Campus image and overlays */}
          <div className="absolute inset-0 z-0">
            <img
              src={bannerBg}
              alt="Sandip University campus"
              className="h-full w-full object-cover object-center brightness-[0.45] contrast-[1.15]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/80 to-[#C8102E]/40 mix-blend-multiply" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: message and links */}
              <div className="lg:col-span-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Admissions open for 2026–27
                </div>

                <h3 className="mb-4 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  Be a Part of
                  <br />
                  <span className="font-serif font-normal italic text-[#FF5A70]">
                    Something Bigger.
                  </span>
                </h3>

                <p className="mb-6 max-w-[540px] text-sm leading-relaxed text-slate-200 lg:text-[15px]">
                  Take the first step towards your academic journey and explore
                  world-class programs, global research initiatives, and vibrant
                  campus life at Sandip University.
                </p>

                <p className="mb-2.5 text-xs font-semibold text-white/70">
                  Not sure where to start? Browse by stream
                </p>
                <div className="mb-7 flex flex-wrap gap-2">
                  {streams.map((stream) => (
                    <a
                      key={stream}
                      href="/academics"
                      className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md transition-colors hover:bg-white hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {stream}
                    </a>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="/admissions"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-[#C8102E] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/50 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E0163A] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href="/academics"
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Explore Programs
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* Right: interactive admission steps card */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl bg-white text-slate-900 shadow-2xl shadow-black/40 transition-transform duration-500 hover:rotate-0 lg:rotate-[1.5deg]">
                  <div className="flex items-center justify-between bg-[#C8102E] px-5 py-3.5 text-white">
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <GraduationCap className="h-4 w-4" />
                      Sandip University Admit Card
                    </div>
                    <span className="text-xs font-semibold text-white/80">
                      Step {step + 1} of {journey.length}
                    </span>
                  </div>

                  <ol
                    className="relative px-5 pb-4 pt-5"
                    role="tablist"
                    aria-label="Admission steps"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-9 left-[38px] top-9 w-px bg-slate-200"
                    />
                    {journey.map((item, index) => {
                      const Icon = item.icon;
                      const isDone = index < step;
                      const isCurrent = index === step;

                      return (
                        <li key={item.title} className="relative">
                          <button
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            onClick={() => setStep(index)}
                            className="flex w-full items-center gap-3.5 rounded-xl py-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
                          >
                            <span
                              className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                                isCurrent
                                  ? "border-[#C8102E] bg-[#C8102E] text-white"
                                  : isDone
                                    ? "border-emerald-500 bg-emerald-500 text-white"
                                    : "border-slate-300 bg-white text-slate-400"
                              }`}
                            >
                              {isDone ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : (
                                <Icon className="h-4 w-4" />
                              )}
                            </span>
                            <span
                              className={`text-sm font-bold transition-colors ${
                                isCurrent ? "text-slate-900" : "text-slate-500"
                              }`}
                            >
                              {item.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>

                  <div className="relative">
                    <div className="mx-5 border-t-2 border-dashed border-slate-300" />
                    <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-[#1a1d2e]" />
                    <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-[#1a1d2e]" />
                  </div>

                  <div className="min-h-[92px] bg-slate-50 px-5 py-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="flex gap-3"
                      >
                        <ActiveIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
                        <p className="text-[13px] leading-relaxed text-slate-600">
                          {journey[step].detail}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* University metrics */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-14">
              {ctaMetrics.map((metric) => {
                const Icon = metric.icon;

                return (
                  <div
                    key={metric.label}
                    className="flex items-center gap-4 px-5 py-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-400/30 bg-[#C8102E]/25 text-[#FFD37A]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-2xl font-black leading-none tracking-tight">
                        {metric.number}
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-200">
                        {metric.label}
                      </p>
                      <p className="text-[11px] text-slate-400">{metric.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-white/80">
              <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              Your journey at Sandip University starts here.
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
