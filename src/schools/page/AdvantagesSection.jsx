import { Reveal, Rich, Section, SectionHeading } from "./ui";

export default function AdvantagesSection({ school, tone }) {
  const { advantages } = school;

  return (
    <Section id="advantages" tone={tone}>
      <SectionHeading eyebrow="Why study here" title={advantages.heading} oneLine />

      <ol className="grid gap-6 md:grid-cols-2">
        {advantages.items.map((text, index) => (
          <Reveal key={text} delay={Math.min(index * 0.08, 0.24)}>
            <li className="relative h-full overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface-raised)] p-8 md:p-10">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-red-600)] font-bold text-white">{index + 1}</span>
              <p className="relative mt-6 leading-8 text-[var(--ink-muted)]">
                <Rich text={text} />
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
