// Small building blocks shared by every section of a school page.
import { motion } from "framer-motion";

// **bold** and *italic* markers in the page text.
export function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={index} className="font-semibold text-[var(--ink)]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) return <em key={index}>{part.slice(1, -1)}</em>;
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

// Renders the parsed page text (paragraphs, sub-headings, bold lines, lists) as it was written.
export function Blocks({ blocks, leadFirst = false }) {
  // The first paragraph is set larger when the section asks for a lead paragraph.
  const leadIndex = leadFirst ? blocks.findIndex((block) => block.t === "p") : -1;

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.t === "h3") {
          return (
            <h3 key={index} className="pt-2 font-[var(--font-display)] text-2xl font-bold leading-tight text-[var(--ink)] md:text-3xl">
              {block.text}
            </h3>
          );
        }
        if (block.t === "strong") {
          return (
            <p key={index} className="font-[var(--font-display)] text-lg font-bold leading-snug text-[var(--ink)]">
              <Rich text={block.text} />
            </p>
          );
        }
        if (block.t === "ul") {
          return (
            <ul key={index} className="space-y-3">
              {block.items.map((item) => (
                <li key={item} className="flex gap-3 leading-7 text-[var(--ink-muted)]">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
                  <span>
                    <Rich text={item} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.t === "ol") {
          return (
            <ol key={index} className="space-y-3">
              {block.items.map((item, i) => (
                <li key={item} className="flex gap-3 leading-7 text-[var(--ink-muted)]">
                  <span className="font-bold text-[var(--brand-red-600)]">{i + 1}.</span>
                  <span>
                    <Rich text={item} />
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        const isLead = index === leadIndex;
        return (
          <p key={index} className={isLead ? "text-xl leading-9 text-[var(--ink)]" : "leading-8 text-[var(--ink-muted)]"}>
            <Rich text={block.text} />
          </p>
        );
      })}
    </div>
  );
}

const TONES = {
  base: "bg-[var(--surface)] text-[var(--ink)]",
  muted: "bg-[var(--surface-muted)] text-[var(--ink)]",
  navy: "bg-[var(--brand-navy)] text-white",
};

export function Section({ id, tone = "base", children }) {
  return (
    <section id={id} className={`relative scroll-mt-36 overflow-hidden py-20 transition-colors duration-300 md:py-28 ${TONES[tone]}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead, onDark = false, oneLine = false, className = "" }) {
  return (
    <div className={`mb-12 md:mb-16 ${oneLine ? "" : "max-w-3xl"} ${className}`}>
      {eyebrow && (
        <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${onDark ? "text-white/70" : "text-[var(--brand-red-600)]"}`}>
          <span aria-hidden="true" className={`h-px w-8 ${onDark ? "bg-white/50" : "bg-[var(--brand-red-600)]"}`} />
          {eyebrow}
        </p>
      )}
      <h2 className={`mt-5 font-[var(--font-display)] font-bold leading-[1.05] ${oneLine ? "text-3xl md:text-4xl lg:whitespace-nowrap" : "text-4xl md:text-5xl"} ${onDark ? "text-white" : "text-[var(--ink)]"}`}>{title}</h2>
      {lead && <p className={`mt-5 text-lg leading-8 ${onDark ? "text-white/75" : "text-[var(--ink-muted)]"}`}>{lead}</p>}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
