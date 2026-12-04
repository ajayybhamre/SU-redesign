import { useState } from "react";
import { ChevronDown, Download } from "lucide-react";

import { Body, SectionShell } from "../ui/blocks";

// Event reports grouped by academic year; each year opens and closes.
// data.groups: [{ label, items: [{ title, url? }] }] — a title with a `url` is a downloadable report (PDF),
// a title without one is listed as text only.
export default function EventReportsSection({ data, title, programme }) {
  const groups = data.groups || [];
  const [open, setOpen] = useState(() => new Set(groups.length ? [groups[0].label] : []));

  const toggle = (label) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });

  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <Body>{data.body}</Body>

      <div className="mt-8 divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)]">
        {groups.map((group) => {
          const isOpen = open.has(group.label);
          const panelId = `events-${group.label.replace(/\W+/g, "-")}`;
          return (
            <div key={group.label}>
              <button
                type="button"
                onClick={() => toggle(group.label)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--surface)] md:px-6"
              >
                <span className="font-[var(--font-display)] text-lg font-bold text-[var(--ink)] md:text-xl">{group.label}</span>
                <span className="flex items-center gap-3">
                  <span className="rounded-full bg-[var(--surface-raised)] px-3 py-1 text-xs font-bold text-[var(--ink-muted)]">{group.items.length}</span>
                  <ChevronDown size={20} className={`text-[var(--ink-muted)] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </span>
              </button>

              {isOpen && (
                <ul id={panelId} className="grid gap-x-8 px-5 pb-5 md:grid-cols-2 md:px-6">
                  {group.items.map((item, index) => (
                    <li key={`${index}-${item.title}`} className="border-t border-[var(--line)] first:border-t-0 md:[&:nth-child(2)]:border-t-0">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open report: ${item.title} (PDF)`}
                          className="group/event flex items-start justify-between gap-3 py-3 text-[15px] leading-6 text-[var(--ink)] transition-colors hover:text-[var(--brand-red-600)]"
                        >
                          <span>{item.title}</span>
                          <span className="mt-0.5 flex shrink-0 items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--brand-red-600)]">
                            PDF
                            <Download size={15} />
                          </span>
                        </a>
                      ) : (
                        <p className="flex gap-3 py-3 text-[15px] leading-6 text-[var(--ink-muted)]">
                          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
                          {item.title}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
