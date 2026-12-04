import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal, Rich, Section, SectionHeading } from "./ui";

export default function FaqSection({ school, tone }) {
  const [open, setOpen] = useState(0);
  const { faqs } = school;
  if (!faqs?.items?.length) return null;

  return (
    <Section id="faq" tone={tone}>
      <SectionHeading eyebrow="FAQ" title={faqs.heading} />

      <Reveal>
        <div className="max-w-8xl space-y-3">
          {faqs.items.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.question} className={`rounded-2xl border bg-[var(--surface-raised)] transition-colors ${isOpen ? "border-[var(--brand-red-600)]" : "border-[var(--line)]"}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 p-5 text-left font-semibold text-[var(--ink)] md:p-6"
                  >
                    {item.question}
                    {isOpen ? <Minus size={18} className="shrink-0 text-[var(--brand-red-600)]" /> : <Plus size={18} className="shrink-0 text-[var(--brand-red-600)]" />}
                  </button>
                </h3>
                {isOpen && (
                  <p className="px-5 pb-6 leading-8 text-[var(--ink-muted)] md:px-6">
                    <Rich text={item.answer} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
