import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { Section, SectionHeading } from "./ui";

// Event report titles, grouped by academic year, with a search box over all of them.
export default function EventsSection({ school, tone }) {
  const { events } = school;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(() => new Set([events.groups[0]?.label]));

  const term = query.trim().toLowerCase();
  const total = useMemo(() => events.groups.reduce((sum, group) => sum + group.items.length, 0), [events]);

  const groups = useMemo(
    () =>
      events.groups
        .map((group) => ({ ...group, items: term ? group.items.filter((item) => item.toLowerCase().includes(term)) : group.items }))
        .filter((group) => group.items.length > 0),
    [events, term],
  );
  const matches = groups.reduce((sum, group) => sum + group.items.length, 0);

  const toggle = (label) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });

  return (
    <Section id="events" tone={tone}>
      <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading eyebrow="Reports" title={events.heading} lead={`${total} event reports across ${events.groups.length} academic years.`} className="!mb-0" />
        <div className="w-full lg:w-80">
          <label htmlFor="events-search" className="mb-3 block text-xs font-bold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            Search events
          </label>
          <div className="relative">
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[var(--brand-red-600)]" />
            <input
              id="events-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Workshop, seminar, visit..."
              className="w-full border-0 border-b border-[var(--line)] bg-transparent py-3 pl-8 pr-9 text-[var(--ink)] outline-none transition-colors placeholder:text-[var(--ink-muted)] focus:border-[var(--brand-red-600)]"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] hover:text-[var(--brand-red-600)]">
                <X size={17} />
              </button>
            )}
          </div>
          {term && <p className="mt-3 text-sm text-[var(--ink-muted)]">{matches} matching {matches === 1 ? "report" : "reports"}</p>}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] px-6 py-14 text-center">
          <h3 className="text-xl font-bold text-[var(--ink)]">No events found</h3>
          <p className="mt-2 text-[var(--ink-muted)]">Try a different word.</p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--line)] overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface-raised)]">
          {groups.map((group) => {
            const isOpen = term ? true : open.has(group.label);
            const panelId = `events-${group.label.replace(/\W+/g, "-")}`;
            return (
              <div key={group.label}>
                <button
                  type="button"
                  onClick={() => toggle(group.label)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  disabled={Boolean(term)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] disabled:cursor-default disabled:hover:bg-transparent md:px-8"
                >
                  <span className="font-[var(--font-display)] text-xl font-bold text-[var(--ink)] md:text-2xl">{group.label}</span>
                  <span className="flex items-center gap-4">
                    <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-bold text-[var(--ink-muted)]">{group.items.length}</span>
                    <ChevronDown size={20} className={`text-[var(--ink-muted)] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>
                {isOpen && (
                  <ul id={panelId} className="grid gap-x-10 px-6 pb-6 md:grid-cols-2 md:px-8">
                    {group.items.map((item, index) => (
                      <li key={`${item}-${index}`} className="flex gap-3 border-t border-[var(--line)] py-3 text-[15px] leading-6 text-[var(--ink-muted)]">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}
