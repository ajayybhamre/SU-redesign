// Small building blocks shared by every programme section.
// Sections pick the blocks they need and put them in the order they want,
// so a pharmacy or design school can reuse them in a different layout.

import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Download, ImageIcon, Minus, Plus, X } from "lucide-react";

const isPlaceholderUrl = (url) => !url || url === "#";
const isInternalUrl = (url) => typeof url === "string" && url.startsWith("/");

// A link to a file (PDF etc.) is a download, not a page of the site, even when it starts with "/".
const FILE_URL = /\.(pdf|docx?|xlsx?|pptx?|zip)(?:[?#].*)?$/i;
const isFileUrl = (url) => typeof url === "string" && FILE_URL.test(url);
const fileTypeLabel = (link) => (link.type || link.url.match(FILE_URL)?.[1] || "pdf").toUpperCase();

const cardClass = "rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]";
const buttonClass =
  "mt-8 inline-flex items-center gap-3 rounded-2xl bg-[var(--brand-navy)] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[var(--brand-red-600)]";

/** Eyebrow + heading. Every section starts with one. */
export function SectionShell({ eyebrow, heading, children }) {
  return (
    <div>
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-red-600)]">{eyebrow}</p>}
      <h2 className="mt-3 font-[var(--font-display)] text-2xl font-bold leading-tight text-[var(--ink)] md:text-3xl">{heading}</h2>
      {children}
    </div>
  );
}

/** Plain intro paragraph. */
export function Body({ children }) {
  if (!children) return null;
  const paragraphs = Array.isArray(children) ? children : [children];
  return (
    <div className="mt-5 max-w-3xl space-y-4 text-justify leading-8 text-[var(--ink-muted)]">
      {paragraphs.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );
}

/** Intro paragraph inside a soft panel (used by Overview). */
export function Callout({ children }) {
  if (!children) return null;
  const paragraphs = Array.isArray(children) ? children : [children];
  return (
    <div className={`mt-6 space-y-4 p-6 text-justify leading-8 text-[var(--ink-muted)] ${cardClass}`}>
      {paragraphs.map((text, index) => (
        <p key={index}>{text}</p>
      ))}
    </div>
  );
}

/** Person card: { image, name, role, department, phone, email, heading }. Any missing field is left out. */
export function Profile({ profile }) {
  if (!profile) return null;
  return (
    <div className={`mt-6 flex flex-col gap-6 p-6 sm:flex-row sm:items-center ${cardClass}`}>
      {profile.image ? (
        <img src={profile.image} alt={profile.name || ""} className="h-44 w-36 shrink-0 rounded-xl object-cover object-top" />
      ) : (
        <ImagePlaceholder label={profile.name || "Photo"} className="h-44 w-36 shrink-0" />
      )}
      <div className="min-w-0 text-left">
        {profile.heading && <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-red-600)]">{profile.heading}</p>}
        <p className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[var(--ink)]">{profile.name}</p>
        {profile.role && <p className="mt-1 font-semibold text-[var(--ink)]">{profile.role}</p>}
        {profile.department && <p className="text-[var(--ink-muted)]">{profile.department}</p>}
        {(profile.phone || profile.email) && (
          <ul className="mt-4 space-y-1 text-[var(--ink-muted)]">
            {profile.phone && (
              <li>
                <a href={`tel:${profile.phone}`} className="hover:text-[var(--brand-red-600)]">{profile.phone}</a>
              </li>
            )}
            {profile.email && (
              <li className="break-all">
                <a href={`mailto:${profile.email}`} className="hover:text-[var(--brand-red-600)]">{profile.email}</a>
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

/** Empty box that holds the place of a photo until the real image is added. */
export function ImagePlaceholder({ label = "Image", className = "aspect-[4/3]" }) {
  return (
    <div
      role="img"
      aria-label={`${label} (image to be added)`}
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] ${className}`}
    >
      <ImageIcon size={22} aria-hidden="true" />
      <span className="text-xs font-semibold uppercase tracking-wider">Image</span>
    </div>
  );
}

/** Grid of photos. A photo opens larger in a pop-up when clicked. [{ image, alt }] — an entry without `image` is left blank. */
export function ImageGrid({ images, heading }) {
  const [openIndex, setOpenIndex] = useState(null);

  // Esc closes the pop-up, arrow keys move between photos.
  useEffect(() => {
    if (openIndex === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") setOpenIndex((i) => (i + 1) % images.length);
      if (event.key === "ArrowLeft") setOpenIndex((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, images?.length]);

  if (!images?.length) return null;
  const current = openIndex === null ? null : images[openIndex];

  return (
    <>
      <SubHeading>{heading}</SubHeading>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {images.map((item, index) =>
          item.image ? (
            <button
              key={index}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photo ${index + 1} of ${images.length}${item.alt ? `: ${item.alt}` : ""}`}
              className={`group overflow-hidden p-2 transition-colors hover:border-[var(--brand-red-600)] ${cardClass}`}
            >
              <img src={item.image} alt={item.alt || ""} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </button>
          ) : (
            <div key={index} className={`p-2 ${cardClass}`}>
              <ImagePlaceholder label={item.alt || "Photo"} />
            </div>
          ),
        )}
      </div>

      {current?.image && (
        <div role="dialog" aria-modal="true" aria-label="Photo" className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 p-4" onClick={() => setOpenIndex(null)}>
          <button type="button" aria-label="Close" onClick={() => setOpenIndex(null)} className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/30">
            <X size={22} />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setOpenIndex((openIndex - 1 + images.length) % images.length); }} className="absolute left-3 rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/30 md:left-6">
                <ChevronLeft size={26} />
              </button>
              <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setOpenIndex((openIndex + 1) % images.length); }} className="absolute right-3 rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/30 md:right-6">
                <ChevronRight size={26} />
              </button>
            </>
          )}
          <img src={current.image} alt={current.alt || ""} onClick={(e) => e.stopPropagation()} className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain shadow-2xl" />
        </div>
      )}
    </>
  );
}

/**
 * Fee structure as one card per programme instead of a wide table.
 * [{ group, title, facts: [{label, value}], fees: [{label, value}], total: {label, value}, eligibilityHeading, eligibility: [paragraphs], linkWords?: [{ text, url }] }]
 * A paragraph that is exactly "OR" is drawn as a divider.
 */
// Turns phrases of a paragraph into links: linkWords = [{ text: "as per table 8.4", url }].
function withLinks(text, linkWords) {
  if (!linkWords?.length) return text;
  const escaped = linkWords.map((word) => word.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, index) => {
    const match = linkWords.find((word) => word.text === part);
    return match ? (
      <a key={index} href={match.url} target="_blank" rel="noreferrer" className="font-semibold text-[var(--brand-red-600)] underline underline-offset-2">
        {part}
      </a>
    ) : (
      part
    );
  });
}

export function FeeCards({ programmes }) {
  if (!programmes?.length) return null;
  return (
    <div className="mt-8 space-y-8">
      {programmes.map((item, index) => (
        <article key={`${index}-${item.title}`} className={`overflow-hidden ${cardClass}`}>
          <header className="border-b border-[var(--line)] bg-[var(--surface)] p-6">
            {item.group && <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-red-600)]">{item.group}</p>}
            <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-[var(--ink)] md:text-2xl">{item.title}</h3>
            {item.facts?.length > 0 && (
              <dl className="mt-5 flex flex-wrap gap-3">
                {item.facts.map((fact) => (
                  <div key={fact.label} className="min-w-[96px] rounded-xl border border-[var(--line)] bg-[var(--surface-muted)] px-4 py-2.5">
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">{fact.label}</dt>
                    <dd className="mt-0.5 font-semibold text-[var(--ink)]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </header>

          <div className="grid gap-8 p-6 lg:grid-cols-[minmax(0,320px)_1fr]">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">Fees</h4>
              <dl className="mt-4 divide-y divide-[var(--line)] rounded-xl border border-[var(--line)]">
                {item.fees?.map((fee) => (
                  <div key={fee.label} className="flex items-start justify-between gap-4 p-4">
                    <dt className="text-sm text-[var(--ink-muted)]">{fee.label}</dt>
                    <dd className="shrink-0 font-semibold text-[var(--ink)]">{fee.value}</dd>
                  </div>
                ))}
                {item.total && (
                  <div className="flex items-center justify-between gap-4 bg-[var(--brand-red-50)] p-4 dark:bg-[var(--brand-red-900)]/20">
                    <dt className="text-sm font-bold text-[var(--ink)]">{item.total.label}</dt>
                    <dd className="shrink-0 text-lg font-bold text-[var(--brand-red-600)]">{item.total.value}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">{item.eligibilityHeading || "Eligibility"}</h4>
              <div className="mt-4 space-y-3 text-justify text-sm leading-7 text-[var(--ink-muted)]">
                {item.eligibility?.map((text, i) =>
                  text === "OR" ? (
                    <div key={i} className="flex items-center gap-3" aria-label="or">
                      <span className="h-px flex-1 bg-[var(--line)]" />
                      <span className="text-xs font-bold tracking-widest text-[var(--brand-red-600)]">OR</span>
                      <span className="h-px flex-1 bg-[var(--line)]" />
                    </div>
                  ) : (
                    <p key={i}>{withLinks(text, item.linkWords)}</p>
                  ),
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Questions that open and close. [{ question, answer }] — answer may be a string or an array of paragraphs. */
export function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  if (!items?.length) return null;
  return (
    <div className="mt-8 space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        const paragraphs = Array.isArray(item.answer) ? item.answer : item.answer ? [item.answer] : [];
        return (
          <div key={`${index}-${item.question}`} className={`${cardClass} ${open ? "border-[var(--brand-red-600)]" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-6 p-5 text-left font-semibold text-[var(--ink)]"
              >
                {item.question}
                {open ? <Minus size={18} className="shrink-0 text-[var(--brand-red-600)]" /> : <Plus size={18} className="shrink-0 text-[var(--brand-red-600)]" />}
              </button>
            </h3>
            {open && (
              <div className="space-y-3 px-5 pb-5 text-justify leading-7 text-[var(--ink-muted)]">
                {paragraphs.map((text, i) => <p key={i}>{text}</p>)}
                {item.links?.length > 0 && <LinkGrid links={item.links} />}
                {!paragraphs.length && !item.links?.length && <p>Answer coming soon.</p>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SubHeading({ children }) {
  if (!children) return null;
  return <h3 className="mt-8 font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{children}</h3>;
}

/** Red-dot bullet list. Pass columns={2} to lay it out in two columns on medium screens and up. */
export function BulletList({ items, heading, compact = false, columns = 1 }) {
  if (!items?.length) return null;
  const listClass =
    columns === 2
      ? "mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2"
      : compact
        ? "mt-4 space-y-3"
        : "mt-8 space-y-4";
  return (
    <>
      <SubHeading>{heading}</SubHeading>
      <ul className={listClass}>
        {items.map((item, index) => (
          <li key={`${index}-${item}`} className="flex items-start gap-3 text-justify text-[var(--ink)]">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Headed groups of bullets, e.g. PEOs / POs / PSOs or student / faculty achievements. */
export function GroupList({ groups }) {
  if (!groups?.length) return null;
  return (
    <div className="mt-8 space-y-10">
      {groups.map((group, index) => (
        <div key={`${index}-${group.heading}`}>
          <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{group.heading}</h3>
          {group.body && <p className="mt-2 max-w-3xl text-justify leading-7 text-[var(--ink-muted)]">{group.body}</p>}
          <BulletList items={group.items} compact />
          {group.footer && <p className="mt-4 max-w-3xl text-justify leading-7 text-[var(--ink-muted)]">{group.footer}</p>}
          <LinkGrid links={group.links} />
        </div>
      ))}
    </div>
  );
}

/** Grid of cards. A card is either a string or { title, description }. */
export function CardGrid({ cards, heading }) {
  if (!cards?.length) return null;
  return (
    <>
      <SubHeading>{heading}</SubHeading>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((card, index) => {
          const isObject = typeof card === "object" && card !== null;
          const title = isObject ? card.title : card;
          const description = isObject ? card.description : null;
          return (
            <div key={`${index}-${title}`} className={`p-5 ${cardClass}`}>
              {isObject && card.icon && (
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]">
                  <ImageIcon size={18} aria-hidden="true" />
                </div>
              )}
              <p className="font-semibold text-[var(--ink)]">{title}</p>
              {description && <p className="mt-2 text-justify text-sm leading-6 text-[var(--ink-muted)]">{description}</p>}
            </div>
          );
        })}
      </div>
    </>
  );
}

/**
 * Faculty / staff list with a search box: [{ name, designation, qualification, experience }].
 * Shown as cards with the person's initials (no photo is needed).
 */
export function PeopleGrid({ people, heading }) {
  const [query, setQuery] = useState("");
  const searchId = useId();
  if (!people?.length) return null;

  const term = query.trim().toLowerCase();
  const visible = term
    ? people.filter((person) => [person.name, person.designation, person.qualification].some((field) => field?.toLowerCase().includes(term)))
    : people;
  const initials = (name) =>
    name
      .replace(/^(dr|mr|mrs|ms|miss|prof)\.?\s*/i, "")
      .split(/[\s.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

  return (
    <>
      <SubHeading>{heading}</SubHeading>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-sm text-[var(--ink-muted)]">
          {term ? `${visible.length} of ${people.length}` : people.length} faculty and staff members
        </p>
        {people.length > 12 && (
        <div className="relative w-full sm:w-72">
          <label htmlFor={searchId} className="sr-only">
            Search the team
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or designation"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-muted)] focus:border-[var(--brand-red-600)]"
          />
        </div>
        )}
      </div>

      {visible.length === 0 ? (
        <p className={`mt-6 p-6 text-center text-[var(--ink-muted)] ${cardClass}`}>No one matches that search.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((person, index) => (
            <li key={`${index}-${person.name}`} className={`flex gap-4 p-4 ${cardClass}`}>
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-sm font-bold text-[var(--brand-red-600)] dark:bg-[var(--brand-red-900)]/20"
              >
                {initials(person.name)}
              </span>
              <div className="min-w-0 text-left">
                <p className="font-semibold leading-snug text-[var(--ink)]">{person.name}</p>
                <p className="mt-1 text-sm font-semibold text-[var(--brand-red-600)]">{person.designation}</p>
                {person.qualification && <p className="mt-1 text-sm leading-5 text-[var(--ink-muted)]">{person.qualification}</p>}
                {person.experience && <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">{person.experience} experience</p>}
                {person.extra && <p className="mt-2 whitespace-pre-line text-xs font-semibold leading-5 text-[var(--ink-muted)]">{person.extra}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

const tileClass = `flex items-center justify-between gap-4 p-5 font-semibold text-[var(--ink)] ${cardClass}`;
const tileHoverClass = "transition-colors hover:border-[var(--brand-red-600)]";

/**
 * One link tile: { label, url, type? }
 *   url: "/syllabus/aero-sem3.pdf"   file in /public   -> downloads
 *   url: "https://..."               external file     -> opens in a new tab
 *   url: "/contact"                  page on the site  -> normal link
 *   url: "#"                         not ready yet     -> shown as "Coming soon"
 * The badge on the right ("PDF") comes from the file extension; set `type: "DOC"` to override it.
 */
function LinkTile({ link }) {
  if (isPlaceholderUrl(link.url)) {
    return (
      <div aria-disabled="true" className={`${tileClass} opacity-60`}>
        {link.label}
        <span className="shrink-0 text-xs font-medium text-[var(--ink-muted)]">Coming soon</span>
      </div>
    );
  }

  // Page inside the site (not a file): normal router link.
  if (isInternalUrl(link.url) && !isFileUrl(link.url)) {
    return (
      <Link to={link.url} className={`${tileClass} ${tileHoverClass}`}>
        {link.label}
        <ArrowRight size={18} className="shrink-0 text-[var(--brand-red-600)]" />
      </Link>
    );
  }

  // File: label on the left, "PDF" + download icon on the right.
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer"
      download={isFileUrl(link.url) ? "" : undefined}
      aria-label={`Download ${link.label} (${fileTypeLabel(link)})`}
      className={`${tileClass} ${tileHoverClass}`}
    >
      {link.label}
      <span className="flex shrink-0 items-center gap-3 text-sm font-bold tracking-wider text-[var(--brand-red-600)]">
        {fileTypeLabel(link)}
        <Download size={20} />
      </span>
    </a>
  );
}

/** Grid of link tiles, e.g. the syllabus PDFs. */
export function LinkGrid({ links }) {
  if (!links?.length) return null;
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {links.map((link, index) => (
        <LinkTile key={`${index}-${link.label}`} link={link} />
      ))}
    </div>
  );
}

/** Scrollable table: { columns: [...], rows: [[...], ...] } */
// A row is an array of cells, or { heading: "..." } for a full-width label row.
// A cell is text (new lines are kept), or { image: true, alt } for a photo slot left blank for now.
export function DataTable({ table, heading }) {
  if (!table?.columns?.length) return null;
  return (
    <>
      <SubHeading>{heading}</SubHeading>
    <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--line)]">
      <table className={`w-full ${table.wide ? "min-w-[1000px]" : table.compact ? "min-w-[560px]" : "min-w-[640px]"} border-collapse text-left text-sm`}>
        <thead>
          {table.headGroups && (
            <tr className="bg-[var(--surface-muted)]">
              {table.headGroups.map((group, index) => (
                <th key={`${index}-${group.label}`} colSpan={group.span || 1} className="border-b border-[var(--line)] p-4 text-left font-bold text-[var(--ink)]">{group.label}</th>
              ))}
            </tr>
          )}
          <tr className={`bg-[var(--surface-muted)] ${table.columns.every((column) => !column) ? "hidden" : ""}`}>
            {table.columns.map((column, index) => (
              <th key={`${index}-${column}`} className="border-b border-[var(--line)] p-4 font-bold text-[var(--ink)]">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(table.rows || []).map((row, rowIndex) =>
            row.heading ? (
              <tr key={rowIndex} className="border-b border-[var(--line)] bg-[var(--surface)]">
                <th colSpan={table.columns.length} className="p-4 text-left font-bold text-[var(--ink)]">{row.heading}</th>
              </tr>
            ) : (
              <tr key={rowIndex} className="border-b border-[var(--line)] last:border-0">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className={`whitespace-pre-line p-4 align-top text-[var(--ink-muted)] ${typeof cell === "string" && cell.length > 90 ? "text-justify" : ""}`}>
                    {cell && typeof cell === "object" && cell.label ? (
                      isPlaceholderUrl(cell.url) ? (
                        <span title="Link will be added" className="font-semibold opacity-50">{cell.label}</span>
                      ) : (
                        <a href={cell.url} target="_blank" rel="noreferrer" className="font-semibold text-[var(--brand-red-600)] hover:underline">{cell.label}</a>
                      )
                    ) : cell && typeof cell === "object" && cell.image ? (
                      typeof cell.image === "string" ? (
                        <img src={cell.image} alt={cell.alt || ""} loading="lazy" className="h-28 w-24 rounded-xl object-cover object-top" />
                      ) : (
                        <ImagePlaceholder label={cell.alt || "Photo"} className="aspect-square w-20" />
                      )
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
    </>
  );
}

/**
 * Call-to-action.
 *   "Ask admissions"      -> button that opens /contact
 *   { label, url }        -> a download / external link is shown as the same tile as the syllabus links
 *                            (PDF badge + download icon, or "Coming soon" while url is "#");
 *                            a page on the site (url starting with "/") is a normal button
 */
export function CtaButton({ cta }) {
  if (!cta) return null;

  if (typeof cta === "string") {
    return (
      <Link to="/contact" className={buttonClass}>
        {cta} <ArrowRight size={17} />
      </Link>
    );
  }

  const isPage = isInternalUrl(cta.url) && !isFileUrl(cta.url);
  if (!isPage) {
    return (
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <LinkTile link={cta} />
      </div>
    );
  }

  return (
    <Link to={cta.url} className={buttonClass}>
      {cta.label} <ArrowRight size={17} />
    </Link>
  );
}