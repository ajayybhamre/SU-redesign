import { ImagePlaceholder, SectionShell } from "../ui/blocks";

// Entries with a picture and the text written about it (achievements, announcements).
// data.entries: [{ image?, paragraphs: [string] }] — a paragraph may hold several lines.
export default function ShowcaseSection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      {data.subheading && <h3 className="mt-6 font-[var(--font-display)] text-lg font-bold text-[var(--ink)]">{data.subheading}</h3>}
      <ul className="mt-6 space-y-6">
        {data.entries?.map((entry, index) => (
          <li key={index} className="grid gap-6 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:p-6">
            {entry.image ? (
              <img src={entry.image} alt={`Achievement ${index + 1}`} loading="lazy" className="w-full rounded-xl object-cover" />
            ) : (
              <ImagePlaceholder label="Photo" />
            )}
            <div className="min-w-0 space-y-3 text-left leading-7 text-[var(--ink-muted)]">
              {entry.paragraphs.map((text, i) => (
                <p key={i} className="whitespace-pre-line">{text}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
