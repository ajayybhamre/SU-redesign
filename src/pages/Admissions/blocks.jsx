// Blocks that only the Admissions pages need (numbered steps, action buttons, contact list).
// They use the same tokens, radius and card style as src/schools/programme/ui/blocks.jsx.
import { createContext, useContext, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Minus, Plus } from "lucide-react";
import schoolsData from "../../schools/data/schoolsData";

const cardClass = "rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]";

const TabContext = createContext(null);

/** Small red link under a step: { label, url } or { label, tab } (tab opens another side tab of the same section). */
function StepLink({ link }) {
  const setTab = useContext(TabContext);
  if (!link) return null;
  const className = "mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-red-600)] hover:underline";
  if (link.tab) {
    return (
      <button type="button" onClick={() => setTab?.(link.tab)} className={className}>
        {link.label} <ArrowRight size={14} />
      </button>
    );
  }
  if (link.url.startsWith("/") && !link.url.endsWith(".pdf")) {
    return (
      <Link to={link.url} className={className}>
        {link.label} <ArrowRight size={14} />
      </Link>
    );
  }
  return (
    <a href={link.url} target="_blank" rel="noreferrer" className={className}>
      {link.label} <ArrowRight size={14} />
    </a>
  );
}

/** Numbered steps: [{ title, description (text or list), contact?, note?, link? }] */
export function StepList({ steps, heading }) {
  if (!steps?.length) return null;
  return (
    <>
      {heading && <h3 className="mt-8 font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{heading}</h3>}
      <ol className="mt-6 grid gap-4 sm:grid-cols-2">
        {steps.map((step, index) => (
          <li key={`${index}-${step.title}`} className={`flex gap-4 p-5 ${cardClass}`}>
            <span className="font-[var(--font-display)] text-2xl font-bold leading-none text-[var(--brand-red-600)]">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-semibold text-[var(--ink)]">{step.title}</p>
              {Array.isArray(step.description) ? (
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[var(--ink-muted)] marker:text-[var(--brand-red-600)]">
                  {step.description.map((line, i) => (
                    <li key={i} className="text-left">{line}</li>
                  ))}
                </ul>
              ) : (
                step.description && <p className="mt-2 text-left text-sm leading-6 text-[var(--ink-muted)]">{step.description}</p>
              )}
              {step.contact?.length > 0 && (
                <p className="mt-3 space-y-0.5 text-sm leading-6 text-[var(--ink-muted)]">
                  {step.contact.map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))}
                </p>
              )}
              {step.note && <p className="mt-3 text-left text-sm leading-6 text-[var(--ink-muted)]">{step.note}</p>}
              <StepLink link={step.link} />
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

const buttonBase = "inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 font-semibold transition-colors";
const primary = `${buttonBase} bg-[var(--brand-navy)] text-white hover:bg-[var(--brand-red-600)]`;
const secondary = `${buttonBase} border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--brand-red-600)] hover:text-[var(--brand-red-600)]`;

/** Row of buttons: [{ label, url }]. "/page" is a router link; http(s):, tel: and mailto: are normal links. */
export function ActionButtons({ actions }) {
  if (!actions?.length) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {actions.map((action, index) => {
        const className = index === 0 ? primary : secondary;
        const content = (
          <>
            {action.label} <ArrowRight size={17} />
          </>
        );
        if (action.url.startsWith("/") && !action.url.endsWith(".pdf")) {
          return (
            <Link key={action.label} to={action.url} className={className}>
              {content}
            </Link>
          );
        }
        const external = action.url.startsWith("http") || action.url.endsWith(".pdf");
        return (
          <a key={action.label} href={action.url} className={className} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {content}
          </a>
        );
      })}
    </div>
  );
}

/** Contact details: [{ label, value, href? }] */
export function ContactList({ contact, heading = "Contact" }) {
  if (!contact?.length) return null;
  return (
    <>
      <h3 className="mt-10 font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{heading}</h3>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {contact.map((row) => (
          <div key={row.label} className={`p-4 ${cardClass}`}>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">{row.label}</dt>
            <dd className="mt-1 font-semibold text-[var(--ink)]">
              {row.href ? (
                <a href={row.href} className="hover:text-[var(--brand-red-600)]">
                  {row.value}
                </a>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** Conditions / notes printed under a table: { heading?, items: [] } */
export function ConditionList({ conditions }) {
  if (!conditions?.items?.length) return null;
  return (
    <div className={`mt-4 p-5 ${cardClass}`}>
      {conditions.heading && <p className="font-semibold text-[var(--ink)]">{conditions.heading}</p>}
      <ul className={`${conditions.heading ? "mt-3" : ""} list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--ink-muted)] marker:text-[var(--brand-red-600)]`}>
        {conditions.items.map((item, index) => (
          <li key={index} className="text-left">{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Plain paragraphs, e.g. the "Note:" lines under the fee table. */
export function NoteList({ notes, heading }) {
  if (!notes?.length) return null;
  return (
    <div className={`mt-6 p-5 ${cardClass}`}>
      {heading && <p className="font-semibold text-[var(--ink)]">{heading}</p>}
      <ul className={`${heading ? "mt-3" : ""} list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--ink-muted)] marker:text-[var(--brand-red-600)]`}>
        {notes.map((note, index) => (
          <li key={index} className="text-left">{note}</li>
        ))}
      </ul>
    </div>
  );
}

/** One card per school with its photo (from the Schools page data), programme count and levels. */
export function SchoolCards({ schools }) {
  if (!schools?.length) return null;
  const list = schools.map((entry) => schoolsData.find((school) => school.slug === entry.slug)).filter(Boolean);
  return (
    <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {list.map((school) => (
        <Link
          key={school.slug}
          to={`/${school.slug}`}
          className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] transition-colors hover:border-[var(--brand-red-600)]"
        >
          <div className="aspect-[16/10] overflow-hidden bg-[var(--surface)]">
            {school.image && <img src={school.image} alt={school.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />}
          </div>
          <div className="p-5">
            <h3 className="font-[var(--font-display)] text-lg font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--brand-red-600)]">{school.name}</h3>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              {school.programsCount} programmes{school.levels?.length ? ` · ${school.levels.join(", ")}` : ""}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-red-600)]">
              View programmes <ArrowRight size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

/** Eligibility: one dropdown per school. schools: [{ school, levels: [{ level, rows: [{ programme, paras }] }] }] */
export function SchoolAccordion({ schools }) {
  const [openIndex, setOpenIndex] = useState(null);
  if (!schools?.length) return null;
  return (
    <div className="mt-8 space-y-3">
      {schools.map((entry, index) => {
        const open = openIndex === index;
        return (
          <div key={entry.school} className={`${cardClass} ${open ? "border-[var(--brand-red-600)]" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-6 p-5 text-left font-semibold text-[var(--ink)]"
              >
                {entry.school}
                <ChevronDown size={18} className={`shrink-0 text-[var(--brand-red-600)] transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
            </h3>
            {open && (
              <div className="space-y-8 px-5 pb-6">
                {entry.levels.map((level) => (
                  <div key={level.level}>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-red-600)]">{level.level}</p>
                    <div className="mt-3 space-y-4">
                      {level.rows.map((row, rowIndex) => (
                        <div key={`${rowIndex}-${row.programme}`} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
                          <p className="font-semibold text-[var(--ink)]">{row.programme}</p>
                          <div className="mt-2 space-y-2 text-sm leading-6 text-[var(--ink-muted)]">
                            {row.paras.map((text, i) =>
                              /^or$/i.test(text) ? (
                                <p key={i} className="font-bold text-[var(--ink)]">OR</p>
                              ) : (
                                <p key={i} className="text-left">{text}</p>
                              ),
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** FAQ with a sidebar of categories on the left and that category's questions on the right. */
export function FaqSidebar({ categories }) {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  if (!categories?.length) return null;
  const category = categories[active] || categories[0];
  const choose = (index) => {
    setActive(index);
    setOpenIndex(null);
  };
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
      <nav aria-label="FAQ categories" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {categories.map((item, index) => (
          <button
            key={item.category}
            type="button"
            onClick={() => choose(index)}
            aria-current={index === active ? "true" : undefined}
            className={`shrink-0 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors lg:w-full ${
              index === active
                ? "border-[var(--brand-red-600)] bg-[var(--brand-red-600)] text-white"
                : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--brand-red-600)] hover:text-[var(--brand-red-600)]"
            }`}
          >
            {item.category}
          </button>
        ))}
      </nav>
      <div className="min-w-0">
        <h3 className="font-[var(--font-display)] text-xl font-bold text-[var(--ink)]">{category.category}</h3>
        <div className="mt-4 space-y-3">
          {category.questions.map((entry, index) => {
            const question = typeof entry === "string" ? entry : entry.question;
            const answer = typeof entry === "string" ? null : entry.answer;
            const paragraphs = Array.isArray(answer) ? answer : answer ? [answer] : [];
            const open = openIndex === index;
            return (
              <div key={`${index}-${question}`} className={`${cardClass} ${open ? "border-[var(--brand-red-600)]" : ""}`}>
                <h4>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-6 p-5 text-left font-semibold text-[var(--ink)]"
                  >
                    {question}
                    {open ? <Minus size={18} className="shrink-0 text-[var(--brand-red-600)]" /> : <Plus size={18} className="shrink-0 text-[var(--brand-red-600)]" />}
                  </button>
                </h4>
                {open && (
                  <div className="space-y-3 px-5 pb-5 text-left leading-7 text-[var(--ink-muted)]">
                    {paragraphs.length ? paragraphs.map((text, i) => <p key={i}>{text}</p>) : <p>Answer coming soon.</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Partner logos (MoU page): [{ image, alt }] */
export function LogoGrid({ logos, heading }) {
  if (!logos?.length) return null;
  return (
    <>
      {heading && <h3 className="mt-8 font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{heading}</h3>}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {logos.map((logo, index) => (
          <div key={`${index}-${logo.alt}`} className="flex aspect-[3/2] items-center justify-center rounded-2xl border border-[var(--line)] bg-white p-4">
            <img src={logo.image} alt={logo.alt || "Partner university"} loading="lazy" className="max-h-full max-w-full object-contain" />
          </div>
        ))}
      </div>
    </>
  );
}

/** One wide picture under the heading: { image, alt } */
export function FigureImage({ figure }) {
  if (!figure?.image) return null;
  return (
    <figure className="mt-8 overflow-hidden rounded-2xl border border-[var(--line)]">
      <img src={figure.image} alt={figure.alt || ""} loading="lazy" className="max-h-[480px] w-full object-cover" />
    </figure>
  );
}

/** Numbered list with a picture for each item (departmental events): [{ text, image, alt }] */
export function EventList({ events, heading }) {
  if (!events?.length) return null;
  return (
    <>
      {heading && <h3 className="mt-10 font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{heading}</h3>}
      <ol className="mt-6 grid gap-5 md:grid-cols-2">
        {events.map((event, index) => (
          <li key={`${index}-${event.text}`} className={`overflow-hidden ${cardClass}`}>
            {event.image && <img src={event.image} alt={event.alt || ""} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
            <div className="flex gap-4 p-5">
              <span className="font-[var(--font-display)] text-2xl font-bold leading-none text-[var(--brand-red-600)]">{String(index + 1).padStart(2, "0")}</span>
              <p className="text-left text-sm leading-6 text-[var(--ink-muted)]">{event.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Sidebar of tabs inside one section. tabs: [{ id, title }]; renderTab(tab) draws the content of the active tab. */
export function SideTabs({ tabs, renderTab }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const tab = tabs.find((item) => item.id === active) || tabs[0];
  if (!tab) return null;
  return (
    <TabContext.Provider value={setActive}>
      <div className="mt-8 grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-10">
        <nav aria-label="Sections" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0 lg:self-start">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              aria-current={item.id === tab.id ? "true" : undefined}
              className={`shrink-0 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors lg:w-full ${
                item.id === tab.id
                  ? "border-[var(--brand-red-600)] bg-[var(--brand-red-600)] text-white"
                  : "border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)] hover:border-[var(--brand-red-600)] hover:text-[var(--brand-red-600)]"
              }`}
            >
              {item.title}
            </button>
          ))}
        </nav>
        <div className="min-w-0">{renderTab(tab)}</div>
      </div>
    </TabContext.Provider>
  );
}
