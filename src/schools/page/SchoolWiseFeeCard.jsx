import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpDown, BookOpen, CalendarClock, Info, Phone } from "lucide-react";
import { Section, SectionHeading } from "./ui";

/*
  Fee structure as printed "fee cards" that open like a folded booklet.

  Closed: a coloured cover with the programme, duration and yearly fee.
  Open (hover with a mouse, tap on touch, or keyboard focus): the cover swings open on
  its hinge. Its inside shows the eligibility ("note" page); the page underneath shows
  the fee breakdown on ruled paper, like a real fee card.

  The cover opens to whichever side has room. On phones, where there is no room beside
  the card, tapping turns the whole card over; its back shows the fees and eligibility,
  and tapping again turns it back.

  Data comes from school.fees (see data/content/soetFees.js).
*/

const HELPLINE = { label: "1800-212-2714", tel: "tel:18002122714" };
const inr = (n) => `₹${new Intl.NumberFormat("en-IN").format(n)}`;

// Cover colours, used in turn so neighbouring cards don't all look the same.
const COVERS = [
  { bg: "linear-gradient(135deg, #0B192C 0%, #16386B 100%)", ink: "text-white", sub: "text-white/70", tag: "bg-white text-[#0B192C]", stitch: "border-white/25" },
  { bg: "linear-gradient(135deg, #8E0A20 0%, #C8102E 100%)", ink: "text-white", sub: "text-white/75", tag: "bg-white text-[#8E0A20]", stitch: "border-white/30" },
  { bg: "linear-gradient(135deg, #D9B66B 0%, #F1DBA4 100%)", ink: "text-[#0B192C]", sub: "text-[#0B192C]/70", tag: "bg-[#0B192C] text-[#F1DBA4]", stitch: "border-[#0B192C]/25" },
];

// Ruled notebook paper.
const PAPER = {
  backgroundColor: "#FFFDF7",
  backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(11,25,44,0.07) 27px, rgba(11,25,44,0.07) 28px)",
};

function EligibilityList({ options, compact = false }) {
  return (
    <ol className="space-y-1.5">
      {options.map((option, i) => (
        <li key={i}>
          {i > 0 && (
            <div className="my-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
              <span className="h-px flex-1 bg-[#C8102E]/25" />
              or
              <span className="h-px flex-1 bg-[#C8102E]/25" />
            </div>
          )}
          <p className={`!text-left text-[#33415C] ${compact ? "text-[11.5px] leading-5" : "text-[12px] leading-[1.6]"}`}>{option}</p>
        </li>
      ))}
    </ol>
  );
}

function Row({ label, value, strong = false }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className={`shrink-0 ${strong ? "font-bold text-[#0B192C]" : "text-[#33415C]"}`}>{label}</span>
      <span aria-hidden="true" className="mb-1 flex-1 border-b-2 border-dotted border-[#0B192C]/20" />
      <span className={`shrink-0 ${strong ? "text-lg font-bold text-[#C8102E]" : "font-semibold text-[#0B192C]"}`}>{value}</span>
    </div>
  );
}

// The fee rows, used on the inner page (and on the back of the card on phones).
function FeeDetails({ programme, group, total }) {
  return (
    <div className="space-y-2.5 text-sm">
      <Row label="Tuition fee" value={inr(programme.tuition)} />
      <Row label="Other fees" value={inr(programme.other)} />
      <div className="border-t-2 border-[#0B192C]/15 pt-2.5">
        <Row label="Total / year" value={inr(total)} strong />
      </div>
      <Row label={`Full course (${group.years} yrs)`} value={`≈ ${inr(total * group.years)}`} />
    </div>
  );
}

function ApplyLink() {
  return (
    <div className="mt-4 flex items-center justify-between">
      <span className="text-[10px] font-medium text-[#33415C]/70">Subject to change</span>
      <Link
        to="/apply"
        onClick={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B192C] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#C8102E]"
      >
        Apply
        <ArrowRight size={13} aria-hidden="true" />
      </Link>
    </div>
  );
}

function FeeBook({ programme, group, index, schoolCode }) {
  const ref = useRef(null);
  const pointer = useRef("mouse");
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("left"); // "left" | "right" | "flip"

  const total = programme.tuition + programme.other;
  const options = group.eligibility[programme.eligibility] ?? [];
  const cover = COVERS[index % COVERS.length];

  // Open towards the side that has room for a second page; phones flip the card over instead.
  const decideSide = () => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const room = r.width + 12;
    if (r.left >= room) setMode("left");
    else if (window.innerWidth - r.right >= room) setMode("right");
    else setMode("flip");
  };
  const show = () => {
    decideSide();
    setOpen(true);
  };
  const toggle = () => (open ? setOpen(false) : show());

  /*
    left / right : the cover swings open on its hinge like a booklet
    flip         : (phones) the whole card turns over; its back shows fees + eligibility
    reduced motion: the cover just fades away
  */
  const coverAnimate = !open
    ? { rotateY: 0, opacity: 1 }
    : reduce
      ? { rotateY: 0, opacity: 0 }
      : mode === "flip"
        ? { rotateY: -180, opacity: 1 }
        : { rotateY: mode === "left" ? -178 : 178, opacity: 1 };

  const origin = mode === "left" ? "left center" : mode === "right" ? "right center" : "center center";
  const flipped = mode === "flip";

  return (
    <div
      ref={ref}
      className="relative h-[340px] [perspective:1800px]"
      style={{ zIndex: open ? 30 : 1 }}
      onPointerDown={(e) => {
        pointer.current = e.pointerType;
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      // keyboard only: a tap also focuses the button, and that must not open + close it at once
      onFocus={(e) => {
        if (e.target.matches?.(":focus-visible")) show();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      {/* ---------- the page underneath: fee details on ruled paper ---------- */}
      <div
        className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-5 shadow-[0_14px_30px_-18px_rgba(11,25,44,0.45)] ring-1 ring-[#0B192C]/10"
        style={PAPER}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-[#C8102E] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">Fee details</span>
          <span className="text-[11px] font-bold text-[#33415C]">
            {group.years} yrs · {group.semesters} sem
          </span>
        </div>
        <h4 className="mt-3 font-[var(--font-display)] text-[15px] font-bold leading-snug text-[#0B192C]">{programme.name}</h4>

        <div className="mt-4 flex-1">
          <FeeDetails programme={programme} group={group} total={total} />
          {/* reduced motion on a phone: the cover fades instead of flipping, so eligibility goes here */}
          {reduce && flipped && open && (
            <div className="mt-4 max-h-28 overflow-y-auto border-t border-[#0B192C]/10 pt-3">
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">Eligibility</div>
              <EligibilityList options={options} compact />
            </div>
          )}
        </div>

        <ApplyLink />
      </div>

      {/* ---------- the cover (front) and its inside ---------- */}
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d", transformOrigin: origin, pointerEvents: open && reduce ? "none" : "auto" }}
        initial={false}
        animate={coverAnimate}
        transition={reduce ? { duration: 0.2 } : { type: "spring", stiffness: 120, damping: 18, mass: 0.9 }}
      >
        {/* front of the cover */}
        <button
          type="button"
          onClick={() => {
            if (pointer.current === "mouse") return; // a mouse already opened it on hover
            toggle();
          }}
          aria-expanded={open}
          aria-label={`${programme.name}: ${inr(total)} per year. Open fee card`}
          className={`absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-5 text-left shadow-[0_18px_36px_-18px_rgba(11,25,44,0.6)] [backface-visibility:hidden] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C8102E]/40 ${cover.ink}`}
          style={{ background: cover.bg }}
        >
          {/* fold shading along the hinge */}
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/25 to-transparent" />
          {/* stitched border */}
          <span aria-hidden="true" className={`pointer-events-none absolute inset-2.5 rounded-xl border border-dashed ${cover.stitch}`} />
          {/* big rupee watermark */}
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 -right-4 font-[var(--font-display)] text-[180px] font-bold leading-none opacity-10">
            ₹
          </span>

          <div className="relative flex items-center justify-between">
            <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] ${cover.tag}`}>Fee card</span>
            <span className={`text-[11px] font-bold uppercase tracking-[0.18em] ${cover.sub}`}>{schoolCode}</span>
          </div>

          <h4 className="relative mt-6 font-[var(--font-display)] text-xl font-bold leading-snug">{programme.name}</h4>
          <span className={`relative mt-2 inline-flex items-center gap-1.5 text-xs font-semibold ${cover.sub}`}>
            <CalendarClock size={13} aria-hidden="true" />
            {group.years} years · {group.semesters} semesters
          </span>

          <div className="relative mt-auto">
            <div className={`text-[11px] font-bold uppercase tracking-[0.18em] ${cover.sub}`}>Yearly fee</div>
            <div className="mt-1 font-[var(--font-display)] text-4xl font-bold leading-none">{inr(total)}</div>
            <div className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${cover.sub}`}>
              <BookOpen size={14} aria-hidden="true" />
              <span className="hidden [@media(hover:hover)]:inline">Hover to open</span>
              <span className="[@media(hover:hover)]:hidden">Tap to open</span>
            </div>
          </div>
        </button>

        {/* inside of the cover.
            Booklet: the "note" page with eligibility.
            Phone flip: the back of the card, with the fees and the eligibility together. Tap to close. */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-5 shadow-[0_14px_30px_-18px_rgba(11,25,44,0.45)] ring-1 ring-[#0B192C]/10 [backface-visibility:hidden]"
          style={{ ...PAPER, transform: "rotateY(180deg)" }}
          aria-hidden={!open}
          onClick={() => {
            if (flipped && pointer.current !== "mouse") setOpen(false);
          }}
        >
          {flipped ? (
            <>
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-[#C8102E] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">Fee details</span>
                <span className="text-[11px] font-semibold text-[#33415C]/80">Tap to close</span>
              </div>
              <h4 className="mt-2 font-[var(--font-display)] text-[15px] font-bold leading-snug text-[#0B192C]">{programme.name}</h4>
              <div className="mt-3">
                <FeeDetails programme={programme} group={group} total={total} />
              </div>
              <div className="mt-3 min-h-0 flex-1 overflow-y-auto border-t border-[#0B192C]/10 pt-2.5" onClick={(e) => e.stopPropagation()}>
                <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8102E]">Eligibility</div>
                <EligibilityList options={options} compact />
              </div>
              <ApplyLink />
            </>
          ) : (
            <>
              <div className="text-center">
                <span className="font-[var(--font-display)] text-base font-bold uppercase tracking-[0.2em] text-[#C8102E]">Eligibility</span>
                <span aria-hidden="true" className="mx-auto mt-1 block h-0.5 w-12 rounded-full bg-[#C8102E]" />
              </div>
              <div className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1">
                <EligibilityList options={options} />
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function FeeStructureSection({ school, tone }) {
  const fees = school.fees;
  const [activeKey, setActiveKey] = useState(fees?.groups[0]?.key);
  const [lowFirst, setLowFirst] = useState(false);

  const group = fees?.groups.find((g) => g.key === activeKey) || fees?.groups[0];

  const programmes = useMemo(() => {
    if (!group) return [];
    const list = [...group.programmes];
    if (lowFirst) list.sort((a, b) => a.tuition + a.other - (b.tuition + b.other));
    return list;
  }, [group, lowFirst]);

  if (!fees?.groups?.length) return null;

  const minTotal = Math.min(...group.programmes.map((p) => p.tuition + p.other));

  return (
    <Section id="fees" tone={tone}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading eyebrow="Fees" title="Fee Structure" lead="Open a card to see the full fee breakdown and eligibility." className="!mb-0" />

        <div role="tablist" aria-label="Fee levels" className="flex flex-wrap gap-2">
          {fees.groups.map((g) => {
            const selected = g.key === group.key;
            return (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveKey(g.key)}
                className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                  selected
                    ? "border-[#0B192C] bg-[#0B192C] text-white"
                    : "border-[var(--line)] text-[var(--ink-muted)] hover:border-[#0B192C] hover:text-[var(--ink)]"
                }`}
              >
                {g.tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* one-line summary + sort */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-dashed border-[var(--line)] py-4">
        <p className="!text-left text-sm text-[var(--ink-muted)]">
          <span className="font-bold text-[var(--ink)]">{group.programmes.length} programmes</span> · {group.years} years ·{" "}
          from <span className="font-bold text-[#C8102E]">{inr(minTotal)}</span> a year
        </p>
        <button
          type="button"
          onClick={() => setLowFirst((v) => !v)}
          aria-pressed={lowFirst}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
            lowFirst ? "border-[#C8102E] bg-[#C8102E] text-white" : "border-[var(--line)] text-[var(--ink)] hover:border-[#C8102E]"
          }`}
        >
          <ArrowUpDown size={15} aria-hidden="true" />
          Fee: low to high
        </button>
      </div>

      {/* fee cards */}
      <div role="tabpanel" className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {programmes.map((p, i) => (
          <FeeBook key={`${group.key}-${p.name}`} programme={p} group={group} index={i} schoolCode={school.code} />
        ))}
      </div>

      {/* note + help */}
      <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-dashed border-[var(--line)] p-5 md:flex-row md:items-center md:justify-between">
        <p className="flex max-w-2xl items-start gap-3 !text-left text-sm leading-6 text-[var(--ink-muted)]">
          <Info size={18} className="mt-0.5 shrink-0 text-[#C8102E]" aria-hidden="true" />
          <span>
            {fees.note} The full-course figure is the yearly fee multiplied by the number of years, at today's fees.
          </span>
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href={HELPLINE.tel}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] px-4 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:border-[#C8102E] hover:text-[#C8102E]"
          >
            <Phone size={16} aria-hidden="true" />
            {HELPLINE.label}
          </a>
          <Link
            to="/apply"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C8102E] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0B192C]"
          >
            Apply now
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}