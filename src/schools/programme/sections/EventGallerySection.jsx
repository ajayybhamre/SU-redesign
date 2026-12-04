import { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";

import { Body, SectionShell } from "../ui/blocks";

// Event posters grouped by year; each year opens and closes, and a poster opens larger when clicked.
// data.groups: [{ label, items: [{ date, title, image? }] }]
export default function EventGallerySection({ data, title, programme }) {
  const groups = data.groups || [];
  const [open, setOpen] = useState(() => new Set(groups.length ? [groups[0].label] : []));
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (event) => event.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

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
          const panelId = `event-gallery-${group.label.replace(/\W+/g, "-")}`;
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
                <ul id={panelId} className="grid gap-5 px-5 pb-6 sm:grid-cols-2 md:px-6 lg:grid-cols-3">
                  {group.items.map((item, index) => (
                    <li key={`${index}-${item.title}`} className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]">
                      {item.image ? (
                        <button type="button" onClick={() => setSelected(item)} aria-label={`Open poster: ${item.title}`} className="block w-full">
                          <img src={item.image} alt={item.title} loading="lazy" className="aspect-square w-full object-cover object-top" />
                        </button>
                      ) : null}
                      <div className="p-4 text-left">
                        {item.date && <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--brand-red-600)]">{item.date}</p>}
                        <p className="mt-1 text-[15px] font-semibold leading-6 text-[var(--ink)]">{item.title}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {selected && (
        <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4">
          <button type="button" aria-label="Close" onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white transition-colors hover:bg-white/30">
            <X size={20} />
          </button>
          <figure onClick={(event) => event.stopPropagation()} className="max-h-full max-w-3xl text-center">
            <img src={selected.image} alt={selected.title} className="mx-auto max-h-[80vh] rounded-xl object-contain" />
            <figcaption className="mt-3 text-sm text-white">
              {selected.date && <span className="font-bold">{selected.date} – </span>}
              {selected.title}
            </figcaption>
          </figure>
        </div>
      )}
    </SectionShell>
  );
}
