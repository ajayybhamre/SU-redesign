import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeading } from "./ui";

/*
  Faculty as hanging staff ID cards.

  Each card follows a printed ID-card layout: a blue top with dot grids, the
  university name and a big serif school code, a hatched strip on the left, a gold
  wedge and a slanted white cut, a round photo overlapping the cut, then the name and
  centred label / value fields, with the website along the bottom.
  All cards in a row are the same height. On hover the card lifts and sways slightly.

  Filter chips by department; the first 8 show, the rest open with "View all".
  Data comes from school.faculty (see data/content/soetFaculty.js).
*/

const VISIBLE = 8;

const initials = (name) =>
  name
    .replace(/^(Dr|Prof|Mr|Mrs|Ms)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

function Field({ label, children }) {
  return (
    <div>
      <dt className="!text-center font-serif text-[15px] font-semibold text-[#123B6E] dark:text-[#8FB4E8]">{label}</dt>
      <dd className="!text-center mt-0.5 text-[12.5px] leading-5 text-[var(--ink-muted)]">{children}</dd>
    </div>
  );
}

function IdCard({ member, schoolCode, index }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="h-full"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: reduce ? 0 : (index % 4) * 0.08 }}
    >
      <motion.div
        style={{ transformOrigin: "50% 0%" }}
        whileHover={reduce ? undefined : { y: -6, rotate: [0, 1.5, -1, 0] }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[0_20px_44px_-22px_rgba(11,25,44,0.5)] ring-1 ring-black/5 dark:bg-[var(--surface-raised)]"
      >
        {/* ---------- coloured top with a slanted bottom edge ---------- */}
        <div className="relative h-[200px] shrink-0 bg-gradient-to-br from-[#0E3A6B] to-[#1B5FA8] text-white">
          {/* dot grids in the top corners */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-4 h-9 w-5 text-white/70"
            style={{ backgroundImage: "radial-gradient(currentColor 1.6px, transparent 1.6px)", backgroundSize: "8px 8px" }}
          />
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 h-9 w-5 text-white/70"
            style={{ backgroundImage: "radial-gradient(currentColor 1.6px, transparent 1.6px)", backgroundSize: "8px 8px" }}
          />

          {/* logo line */}
          <div className="flex items-center justify-center gap-2 pt-5">
            <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full bg-white" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">Sandip University</span>
          </div>
          <div className="mt-2 text-center text-xs font-medium text-white/85">School of</div>
          <div className="text-center font-serif text-[40px] font-bold leading-none tracking-wide">{schoolCode}</div>

          {/* hatched strip on the left edge */}
          <span
            aria-hidden="true"
            className="absolute left-3 top-[88px] h-[96px] w-3 border-l-2 border-white/80"
            style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.85) 0 2px, transparent 2px 7px)" }}
          />

          {/* gold wedge on the right */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[#F6C531]"
            style={{ clipPath: "polygon(58% 70%, 100% 56%, 100% 86%)" }}
          />
          {/* white slanted cut */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-white dark:bg-[var(--surface-raised)]"
            style={{ clipPath: "polygon(0 78%, 100% 86%, 100% 100%, 0 100%)" }}
          />
        </div>

        {/* faint diagonal lines across the white part, like the printed card */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[200px] opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(160deg, transparent 49.6%, rgba(11,25,44,0.06) 50%, transparent 50.4%), linear-gradient(20deg, transparent 49.6%, rgba(11,25,44,0.05) 50%, transparent 50.4%)",
          }}
        />

        {/* ---------- photo, overlapping the cut ---------- */}
        <div className="relative z-10 -mt-[72px] flex justify-center">
          <div className="h-[118px] w-[118px] overflow-hidden rounded-full border-[5px] border-white bg-[var(--surface-muted)] shadow-[0_8px_20px_-8px_rgba(11,25,44,0.5)] ring-2 ring-[#1B5FA8]/50 dark:border-[var(--surface-raised)]">
            {member.photo ? (
              <img src={member.photo} alt={member.name} loading="lazy" className="h-full w-full object-cover object-top" />
            ) : (
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0E3A6B] to-[#1B5FA8] font-serif text-3xl font-bold text-white">
                {initials(member.name)}
              </div>
            )}
          </div>
        </div>

        {/* ---------- name + fields, centred ---------- */}
        <div className="relative z-10 flex flex-1 flex-col px-5 pb-4 pt-3">
          <h3 className="!text-center font-serif text-xl font-bold leading-snug text-[var(--ink)]">{member.name}</h3>
          <p className="!text-center mt-0.5 text-[13px] font-semibold uppercase tracking-wide text-[var(--brand-red-600)]">{member.designation}</p>

          <dl className="mt-4 space-y-3">
            {member.department && <Field label="Department">{member.department}</Field>}
            {member.qualification && <Field label="Qualification">{member.qualification}</Field>}
            {member.experience && <Field label="Experience">{member.experience}</Field>}
            {member.specialisation && <Field label="Specialisation">{member.specialisation}</Field>}
            {member.email && (
              <Field label="Email address">
                <a href={`mailto:${member.email}`} className="break-all hover:text-[var(--brand-red-600)] hover:underline">
                  {member.email}
                </a>
              </Field>
            )}
          </dl>

          {/* website line at the bottom, like a printed ID */}
          <div className="mt-auto pt-5 text-center font-serif text-[13px] italic text-[var(--ink-muted)]">www.sandipuniversity.edu.in</div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function FacultySection({ school, tone }) {
  const faculty = school.faculty ?? [];
  const [dept, setDept] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(faculty.map((m) => m.department).filter(Boolean)))],
    [faculty]
  );

  if (!faculty.length) return null;

  const filtered = dept === "All" ? faculty : faculty.filter((m) => m.department === dept);
  const shown = showAll ? filtered : filtered.slice(0, VISIBLE);

  return (
    <Section id="faculty" tone={tone}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow="Faculty" title="Meet Our Faculty" lead="The teachers and mentors who guide our students." className="!mb-0" />
        <span className="text-sm font-semibold text-[var(--ink-muted)]">{faculty.length} faculty members</span>
      </div>

      {/* department filter */}
      {departments.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by department">
          {departments.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={dept === d}
              onClick={() => {
                setDept(d);
                setShowAll(false);
              }}
              className={`rounded-full border px-4 py-1.5 text-sm font-bold transition-colors ${
                dept === d
                  ? "border-[#0B192C] bg-[#0B192C] text-white"
                  : "border-[var(--line)] text-[var(--ink-muted)] hover:border-[#0B192C] hover:text-[var(--ink)]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((m, i) => (
          <IdCard key={`${m.name}-${i}`} member={m} schoolCode={school.code} index={i} />
        ))}
      </div>

      {filtered.length > VISIBLE && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand-red-600)] hover:text-[var(--brand-red-600)]"
          >
            {showAll ? "Show less" : `View all ${filtered.length} faculty`}
            <ChevronDown size={16} className={`transition-transform ${showAll ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>
      )}
    </Section>
  );
}