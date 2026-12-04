import { useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { Blocks, Reveal, Section } from "./ui";

// Two initials from the name ("Dr." is skipped); the school code when the page names no dean.
function monogram(name, code) {
  if (!name) return code;
  const words = name.replace(/^Dr\.?\s*/i, "").split(/\s+/).filter(Boolean);
  return words.slice(0, 2).map((word) => word[0]).join("");
}

const PREVIEW_BLOCKS = 2;

export default function DeanSection({ school, tone }) {
  const { dean } = school;
  const [expanded, setExpanded] = useState(false);
  const canCollapse = dean.body.length > PREVIEW_BLOCKS;
  const shown = expanded || !canCollapse ? dean.body : dean.body.slice(0, PREVIEW_BLOCKS);

  return (
    <Section id="dean" tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <div className="relative overflow-hidden rounded-3xl bg-[var(--brand-navy)]">
              {dean.image ? (
                <img src={dean.image} alt={dean.name || "Dean"} loading="lazy" className="aspect-[4/5] w-full object-cover object-top" />
              ) : (
                <div className="flex aspect-[4/5] w-full items-center justify-center bg-gradient-to-br from-[var(--brand-navy)] to-[#10315f]">
                  <span className="font-[var(--font-display)] text-8xl font-bold tracking-tight text-white/90">{monogram(dean.name, school.code)}</span>
                </div>
              )}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-[var(--brand-red-600)]" />
            </div>
            {(dean.name || dean.designation) && (
              <div className="mt-6">
                {dean.name && <p className="font-[var(--font-display)] text-2xl font-bold text-[var(--ink)]">{dean.name}</p>}
                {dean.designation && <p className="mt-1 font-semibold leading-6 text-[var(--brand-red-600)]">{dean.designation}</p>}
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-red-600)]">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--brand-red-600)]" />
            Leadership
          </p>
          <h2 className="mt-5 font-[var(--font-display)] text-4xl font-bold leading-[1.05] text-[var(--ink)] md:text-5xl">{dean.heading}</h2>
          <Quote aria-hidden="true" className="mt-10 text-[var(--brand-red-600)]" size={36} />

          <div className="relative mt-6">
            <Blocks blocks={shown} />
            {expanded && dean.signature.length > 0 && (
              <div className="mt-10 border-l-2 border-[var(--brand-red-600)] pl-5">
                {dean.signature.map((line, index) => (
                  <p key={line} className={index === 0 ? "font-semibold text-[var(--ink)]" : "leading-7 text-[var(--ink-muted)]"}>
                    {line.replace(/\*\*/g, "")}
                  </p>
                ))}
              </div>
            )}
            {!expanded && canCollapse && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t to-transparent ${
                  tone === "muted" ? "from-[var(--surface-muted)]" : "from-[var(--surface)]"
                }`}
              />
            )}
          </div>

          {canCollapse && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="group mt-8 inline-flex items-center gap-3 rounded-2xl bg-[var(--brand-navy)] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[var(--brand-red-600)]"
            >
              {expanded ? "Show less" : "Read Full Message"}
              <ChevronDown size={18} className={`transition-transform ${expanded ? "rotate-180" : "group-hover:translate-y-0.5"}`} />
            </button>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
