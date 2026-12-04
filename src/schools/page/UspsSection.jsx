import { Reveal, Section, SectionHeading } from "./ui";

export default function UspsSection({ school }) {
  const { usps } = school;

  return (
    <Section id="usps" tone="navy">
      <div aria-hidden="true" className="absolute -right-24 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute -right-6 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-[var(--brand-red-600)]/40" />

      <div className="relative">
        <SectionHeading eyebrow="What sets us apart" title={usps.heading} onDark />

        <ul className="grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {usps.items.map((item, index) => (
            <Reveal key={item} delay={index * 0.08} className="h-full">
              <li className="flex h-full min-h-[220px] flex-col justify-between bg-[var(--brand-navy)] p-8 transition-colors duration-300 hover:bg-[#0c2a57]">
                <span className="font-[var(--font-display)] text-5xl font-bold text-[var(--brand-red-600)]">{String(index + 1).padStart(2, "0")}</span>
                <span className="mt-10 font-[var(--font-display)] text-2xl font-bold leading-snug text-white">{item}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
