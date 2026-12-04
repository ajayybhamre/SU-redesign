import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Handshake } from "lucide-react";
import { programmePath } from "../../utils/schoolPaths";
import { explorePath } from "../explore/exploreData";
import { countInGroup } from "../data/content/build";
import { Reveal, Section, SectionHeading } from "./ui";
import CertificateTables from "./CertificateTables";
import NoticeStack from "./NoticeStack";
import { NOTICES } from "../data/notices";

function Badge({ children, tone = "plain" }) {
  const styles =
    tone === "red"
      ? "bg-[var(--brand-red-50)] text-[var(--brand-red-700)] dark:bg-[var(--brand-red-600)]/20 dark:text-[var(--brand-red-100)]"
      : tone === "onDark"
        ? "bg-white/15 text-white ring-1 ring-white/20"
        : "bg-[var(--surface-muted)] text-[var(--ink-muted)]";
  return (
    <span className={`inline-flex shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${styles}`}>
      {children}
    </span>
  );
}

/*
  One programme as a compact row: number, title, badges and an arrow, all on one line.
  The whole row is a link. Rows sit in two columns on wide screens, so a long list
  takes far less space than a grid of cards.

  A programme with `partner` (e.g. partner: "IBM") gets a navy row with white text
  and a red partner chip. Optional `partnerLabel` changes the chip's hidden label
  for screen readers, e.g. "In association with".
*/
function ProgrammeRow({ item, schoolSlug, index }) {
  const featured = Boolean(item.partner);
  const label = item.partnerLabel || "Knowledge Partner";

  return (
    <Link
      to={programmePath(schoolSlug, item.slug)}
      className={`group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-red-600)] md:px-5 ${
        featured
          ? "bg-gradient-to-r from-[var(--brand-navy)] via-[#123B6E] to-[#1B4F8F] text-white shadow-[0_10px_26px_-14px_rgba(11,25,44,0.7)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(11,25,44,0.8)]"
          : "border border-[var(--line)] bg-[var(--surface-raised)] hover:border-[var(--brand-red-600)] hover:shadow-[0_8px_22px_-14px_rgba(200,16,46,0.4)]"
      }`}
    >
      {/* number */}
      <span
        className={`w-7 shrink-0 font-[var(--font-display)] text-sm font-bold ${
          featured ? "text-[#FF8A9A]" : "text-[var(--brand-red-600)]"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* title + badges (badges drop under the title on small screens) */}
      <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
        <span
          className={`font-[var(--font-display)] text-[15px] font-bold leading-snug md:text-base ${
            featured ? "text-white" : "text-[var(--ink)] group-hover:text-[var(--brand-red-600)]"
          } transition-colors`}
        >
          {item.title}
        </span>

        {(item.partner || item.note || item.seats) && (
          <span className="flex flex-wrap items-center gap-1.5">
            {featured && (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--brand-red-600)] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <Handshake size={12} aria-hidden="true" />
                <span className="sr-only">{label}: </span>
                {item.partner}
              </span>
            )}
            {item.note && <Badge tone={featured ? "onDark" : "red"}>{item.note}</Badge>}
            {item.seats && <Badge tone={featured ? "onDark" : "plain"}>{item.seats}</Badge>}
          </span>
        )}
      </span>

      {/* arrow */}
      <span
        aria-hidden="true"
        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
          featured
            ? "bg-white/15 text-white group-hover:bg-white group-hover:text-[var(--brand-navy)]"
            : "bg-[var(--surface-muted)] text-[var(--brand-red-600)] group-hover:bg-[var(--brand-red-600)] group-hover:text-white"
        }`}
      >
        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

function ProgrammeList({ items, schoolSlug }) {
  return (
    <div className="grid gap-3 lg:grid-cols-2 lg:gap-x-5">
      {items.map((item, index) => (
        <ProgrammeRow key={item.slug} item={item} schoolSlug={schoolSlug} index={index} />
      ))}
    </div>
  );
}

export default function ProgrammesSection({ school, tone }) {
  const [activeKey, setActiveKey] = useState(school.groups[0].key);
  const group = school.groups.find((g) => g.key === activeKey) || school.groups[0];
  const notices = school.notices?.length ? school.notices : NOTICES[school.slug] ?? [];

  return (
    <Section id="programmes" tone={tone}>
      {/* Heading on the left, notice cards on the right (stacked below on mobile) */}
      <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <SectionHeading eyebrow="Programs" title="Programs Offered" className="!mb-0 shrink-0" />
        {notices.length > 0 && (
          <div className="w-full max-w-2xl self-center lg:w-[38rem] lg:self-auto xl:w-[44rem]">
            <NoticeStack notices={notices} />
          </div>
        )}
      </div>

      <div role="tablist" aria-label="Programme levels" className="mb-8 flex flex-wrap gap-x-2 border-b border-[var(--line)]">
        {school.groups.map((g) => {
          const selected = g.key === group.key;
          return (
            <button
              key={g.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveKey(g.key)}
              className={`-mb-px flex shrink-0 items-center gap-3 border-b-2 px-4 py-4 text-sm font-bold transition-colors duration-200 md:px-6 ${
                selected ? "border-[var(--brand-red-600)] text-[var(--brand-red-600)]" : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {g.tab}
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${selected ? "bg-[var(--brand-red-600)] text-white" : "bg-[var(--surface-muted)] text-[var(--ink-muted)]"}`}
              >
                {countInGroup(g)}
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">{group.label}</h3>

      <Reveal key={group.key}>
        <div role="tabpanel">
          {/* Programmes that have a page of their own (a programme marked noPage is only a heading for its specialisations) */}
          <ProgrammeList items={group.items.filter((item) => !item.noPage)} schoolSlug={school.slug} />

          {/* Specialisations, listed the same way under their own heading */}
          {group.items
            .filter((item) => item.specializations?.length)
            .map((item) => (
              <div key={`${item.slug}-specialisations`} className="mt-10">
                <h4 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {item.specialisationLabel || `${item.title} – Specialisation in:`}
                </h4>
                <ProgrammeList items={item.specializations} schoolSlug={school.slug} />
              </div>
            ))}
        </div>
      </Reveal>

      {school.certificateTables.length > 0 && <CertificateTables tables={school.certificateTables} />}

      <div className="mt-12 flex justify-center">
        <Link
          to={explorePath(school.slug)}
          className="inline-flex items-center gap-3 rounded-2xl bg-[var(--brand-navy)] px-8 py-4 font-semibold text-white transition-colors hover:bg-[var(--brand-red-600)]"
        >
          Explore {school.code}
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </Section>
  );
}