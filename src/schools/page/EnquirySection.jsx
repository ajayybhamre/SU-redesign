import { Link } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { admissionContact } from "../data/content";
import { Section } from "./ui";

// Admission contact details shown at the end of every school page.
export default function EnquirySection() {
  const details = [
    { icon: Phone, label: "Admission Helpline", value: admissionContact.helpline, href: admissionContact.helplineHref },
    { icon: Phone, label: "Phone", value: admissionContact.phone, href: admissionContact.phoneHref },
    { icon: Mail, label: "Email", value: admissionContact.email, href: `mailto:${admissionContact.email}`, wide: true },
    { icon: MapPin, label: "Contact", value: admissionContact.address, wide: true },
  ];

  return (
    <Section id="enquire" tone="navy">
      <div aria-hidden="true" className="absolute -left-32 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[var(--brand-red-600)]/15 to-transparent" />

      <div className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
            <span aria-hidden="true" className="h-px w-8 bg-white/50" />
            Enquire Now
          </p>
          <h2 className="mt-5 max-w-2xl font-[var(--font-display)] text-4xl font-bold leading-[1.05] text-white md:text-6xl">Enter Contact Details for Admissions</h2>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/apply"
              className="group inline-flex items-center gap-3 rounded-2xl bg-[var(--brand-red-600)] px-7 py-4 font-semibold text-white transition-colors hover:bg-[var(--brand-red-700)]"
            >
              Apply now
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={admissionContact.helplineHref}
              className="inline-flex items-center gap-3 rounded-2xl border border-white/30 px-7 py-4 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Phone size={18} /> Call {admissionContact.helpline}
            </a>
          </div>
        </div>

        <dl className="grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:col-span-6">
          {details.map(({ icon: Icon, label, value, href, wide }) => (
            <div key={label} className={`flex gap-4 bg-[var(--brand-navy)] p-7 ${wide ? "sm:col-span-2" : ""}`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                <Icon size={19} />
              </span>
              <div className="min-w-0">
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">{label}</dt>
                <dd className="mt-1 break-words text-lg font-semibold leading-snug text-white">
                  {href ? (
                    <a href={href} className="transition-colors hover:text-[var(--brand-red-100)]">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
