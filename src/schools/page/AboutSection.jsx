import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, ChevronDown, Cpu, FlaskConical, GraduationCap, Lightbulb, Target, Telescope } from "lucide-react";
import { countProgrammes } from "../data/content/build";
import { Reveal, Rich, Section, SectionHeading } from "./ui";

/*
  About the school.
  Left : a photo of the school with a floating "programmes" card and the school code.
  Right: heading, the first sentence as a larger lead, the rest of the text (long text
         folds behind "Read more"), the school's USPs as icon chips, and Vision / Mission
         cards when the page text has them.

  Photo: the "image" field on the About section in the school's JSON
         (e.g. "/images/schools/soet-about.webp"), else school.aboutImage, else the hero image.
*/

const USP_ICONS = [Lightbulb, Cpu, FlaskConical, GraduationCap];

// "First sentence. Rest of the paragraph..." -> ["First sentence.", "Rest of the paragraph..."]
function splitLead(text = "") {
  const match = text.match(/^(.+?[.!?])\s+(.*)$/s);
  return match ? [match[1], match[2]] : [text, ""];
}

export default function AboutSection({ school, tone }) {
  const { about } = school;
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();

  // Photo candidates in order: the About section's own "image" in the JSON, school.aboutImage
  // (imported in soet.js), then the hero / banner image. If one fails to load, the next is tried.
  const candidates = [about.image, school.aboutImage, school.heroImage, school.banner?.image].filter(Boolean);
  const [imageIndex, setImageIndex] = useState(0);
  const image = candidates[imageIndex];
  const paragraphs = about.blocks.filter((b) => b.t === "p").map((b) => b.text);
  const otherBlocks = about.blocks.filter((b) => b.t !== "p");
  const [lead, firstRest] = splitLead(paragraphs[0]);
  const body = [firstRest, ...paragraphs.slice(1)].filter(Boolean);
  const isLong = body.join(" ").length > 420;
  const usps = school.usps?.items ?? [];

  return (
    <Section id="about" tone={tone}>
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* ---------- photo ---------- */}
        <Reveal className="relative lg:col-span-5">
          {/* ---------- animated background behind the photo ---------- */}
          {/* dot grid that drifts slowly */}
          <motion.div
            aria-hidden="true"
            className="absolute -right-6 -top-10 h-40 w-40 text-[var(--brand-red-600)]/30 sm:-right-10"
            style={{ backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)", backgroundSize: "16px 16px" }}
            animate={reduce ? undefined : { x: [0, 10, 0], y: [0, -12, 0] }}
            transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
          />

          {/* soft pink shape: gently sways and breathes */}
          <motion.div
            aria-hidden="true"
            className="absolute -left-4 -top-4 h-full w-full rounded-[2rem] bg-gradient-to-br from-[var(--brand-red-50)] to-[#8b837a] dark:from-[var(--brand-red-600)]/20 dark:to-[var(--brand-red-600)]/5 sm:-left-6 sm:-top-6"
            animate={reduce ? undefined : { rotate: [-3, 2, -3], scale: [1, 1.03, 1], x: [0, -6, 0] }}
            transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
          />

          {/* thin outline frame that rotates the other way */}
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-5 -right-5 h-[85%] w-[85%] rounded-[2rem] border-2 border-dashed border-[var(--brand-red-600)]/35"
            animate={reduce ? undefined : { rotate: [3, -2, 3], x: [0, 6, 0], y: [0, 6, 0] }}
            transition={{ duration: 12, ease: "easeInOut", repeat: Infinity }}
          />

          {/* glowing blob that pulses */}
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[var(--brand-red-600)]/20 blur-3xl"
            animate={reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          />

          <div className="relative overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-black/15 dark:border-[var(--surface-raised)]">
            {image ? (
              <img
                src={image}
                alt={`${school.name} campus`}
                loading="lazy"
                onError={() => setImageIndex((i) => i + 1)}
                className="aspect-[4/5] w-full object-cover"
              />
            ) : (
              <div className="aspect-[4/5] w-full bg-[var(--brand-navy)]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-navy)]/70 via-transparent to-transparent" />

            {/* school code on the photo */}
            <span className="absolute bottom-5 left-6 font-[var(--font-display)] text-5xl font-bold uppercase tracking-tight text-white/90 drop-shadow-lg md:text-6xl">
              {school.code}
            </span>
          </div>

          {/* floating fact card */}
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-[var(--surface-raised)] px-5 py-4 shadow-xl ring-1 ring-[var(--line)] sm:-right-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--brand-red-600)] text-white">
                <BookOpen size={20} aria-hidden="true" />
              </span>
              <div>
                <div className="font-[var(--font-display)] text-2xl font-bold leading-none text-[var(--ink)]">
                  {countProgrammes(school)}+
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">Programmes</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---------- text ---------- */}
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="About" title={about.heading} className="!mb-8" />

          {lead && (
            <p className="!text-left text-xl font-medium leading-9 text-[var(--ink)]">
              <Rich text={lead} />
            </p>
          )}

          {body.length > 0 && (
            <div className="relative mt-5">
              <div className={`space-y-4 ${isLong && !expanded ? "line-clamp-5" : ""}`}>
                {body.map((text, i) => (
                  <p key={i} className="!text-left leading-8 text-[var(--ink-muted)]">
                    <Rich text={text} />
                  </p>
                ))}
              </div>

              {isLong && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[var(--brand-red-600)] hover:underline"
                >
                  {expanded ? "Read less" : "Read more"}
                  <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* any lists or sub-headings from the page text, shown after the paragraphs */}
          {otherBlocks.length > 0 && (
            <ul className="mt-6 space-y-2">
              {otherBlocks.flatMap((b) => b.items || (b.text ? [b.text] : [])).map((line) => (
                <li key={line} className="flex gap-3 leading-7 text-[var(--ink-muted)]">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
                  <span>
                    <Rich text={line} />
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* USPs as icon chips */}
          {usps.length > 0 && (
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {usps.map((usp, i) => {
                const Icon = USP_ICONS[i % USP_ICONS.length];
                return (
                  <div
                    key={usp}
                    className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-4 py-3 transition-colors hover:border-[var(--brand-red-600)]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--brand-red-50)] text-[var(--brand-red-600)] dark:bg-[var(--brand-red-600)]/15">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-[var(--ink)]">{usp}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Vision / Mission, when the page text has them */}
          {(about.vision || about.mission) && (
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {about.vision && (
                <div className="rounded-2xl bg-[var(--brand-navy)] p-6 text-white">
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-white/80">
                    <Telescope size={18} aria-hidden="true" />
                    {about.vision.label}
                  </div>
                  <p className="!text-left mt-3 leading-7 text-white/90">{about.vision.text}</p>
                </div>
              )}
              {about.mission && (
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-6">
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[var(--brand-red-600)]">
                    <Target size={18} aria-hidden="true" />
                    {about.mission.label}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {about.mission.items.map((m) => (
                      <li key={m} className="flex gap-3 leading-7 text-[var(--ink-muted)]">
                        <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}