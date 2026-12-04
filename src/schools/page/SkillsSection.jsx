import { Check } from "lucide-react";
import { Reveal, Section, SectionHeading } from "./ui";

export default function SkillsSection({ school, tone }) {
  const { skills } = school;

  return (
    <Section id="skills" tone={tone}>
      <SectionHeading eyebrow="Beyond the classroom" title={skills.heading} />

      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] px-5 py-4 font-semibold text-[var(--ink)] transition-colors duration-300 hover:border-[var(--brand-red-600)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-red-50)] text-[var(--brand-red-700)] dark:bg-[var(--brand-red-600)]/20 dark:text-[var(--brand-red-100)]">
                <Check size={16} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
