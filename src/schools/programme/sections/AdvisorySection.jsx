import { ImagePlaceholder, SectionShell } from "../ui/blocks";

// Advisory board: one card per member — photo, name, designation, current workplace and profile paragraphs.
// data.members: [{ name, designation, workplace, image?, paragraphs?: [] }]
export default function AdvisorySection({ data, title, programme }) {
  return (
    <SectionShell eyebrow={programme.title} heading={data.heading || title}>
      <ul className="mt-8 space-y-6">
        {data.members?.map((member) => (
          <li key={member.name} className="flex flex-col gap-6 rounded-2xl border border-[var(--line)] bg-[var(--surface-muted)] p-6 sm:flex-row">
            {member.image ? (
              <img src={member.image} alt={member.name} loading="lazy" className="h-40 w-36 shrink-0 rounded-xl object-cover object-top" />
            ) : (
              <ImagePlaceholder label={member.name} className="h-40 w-36 shrink-0" />
            )}
            <div className="min-w-0 text-left">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[var(--ink)]">{member.name}</h3>
              <p className="mt-1 font-semibold text-[var(--ink)]">{member.designation}</p>
              {member.workplace && <p className="text-[var(--ink-muted)]">Current Workplace: {member.workplace}</p>}
              {member.paragraphs?.length > 0 && (
                <div className="mt-4 space-y-3 text-justify leading-7 text-[var(--ink-muted)]">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-red-600)]">Profile</p>
                  {member.paragraphs.map((text, index) => (
                    <p key={index}>{text}</p>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
