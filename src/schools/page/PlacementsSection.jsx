import { Reveal, Section, SectionHeading } from "./ui";

export default function PlacementsSection({ school, tone }) {
  const { placements } = school;

  return (
    <Section id="placements" tone={tone}>
      <SectionHeading eyebrow="Careers" title={placements.heading} />

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {placements.names.map((name, index) => (
          <Reveal key={name} delay={Math.min(index * 0.05, 0.3)} className="h-full">
            <li className="flex h-full min-h-[120px] items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] px-4 text-center font-[var(--font-display)] text-xl font-bold leading-snug text-[var(--ink)] transition-colors duration-300 hover:border-[var(--brand-red-600)] hover:text-[var(--brand-red-600)]">
              {name}
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
