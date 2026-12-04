import { OFFICIAL_CONTACT_INFO } from "../../pages/InternationalAdmission/contactTravelData";
import { UserCheck, Globe, Phone, Mail, ArrowRight } from "lucide-react";
import "./QuickContactCards.css";

// Strip spaces, dashes and brackets so tel: links work on every phone
const toTel = (num = "") => `tel:${String(num).replace(/[^\d+]/g, "")}`;

const cards = [
  {
    icon: UserCheck,
    title: "Admissions Support",
    body: (
      <p>Applications, eligibility criteria, specializations, and offer letters.</p>
    ),
    cta: "Contact Admissions",
    href: "#enquiry-form",
  },
  {
    icon: Globe,
    title: "International Student Desk",
    body: <p>Visa support letters, FRRO registration, and arrival assistance.</p>,
    cta: "Get Support",
    href: "#enquiry-form",
  },
  {
    icon: Phone,
    title: "Call Us Directly",
    body: (
      <dl className="space-y-1">
        <div className="flex flex-wrap gap-x-1">
          <dt className="font-medium">Toll-free:</dt>
          <dd>
            <a
              href={toTel(OFFICIAL_CONTACT_INFO.tollFree)}
              className="font-semibold text-slate-900 hover:text-orange-600 dark:text-white dark:hover:text-orange-400"
            >
              {OFFICIAL_CONTACT_INFO.tollFree}
            </a>
          </dd>
        </div>
        <div className="flex flex-wrap gap-x-1">
          <dt className="font-medium">Direct:</dt>
          <dd>
            <a
              href={toTel(OFFICIAL_CONTACT_INFO.admissionsPhone1)}
              className="font-semibold text-slate-900 hover:text-orange-600 dark:text-white dark:hover:text-orange-400"
            >
              {OFFICIAL_CONTACT_INFO.admissionsPhone1}
            </a>
          </dd>
        </div>
      </dl>
    ),
    cta: "Call Helpline Now",
    href: toTel(OFFICIAL_CONTACT_INFO.tollFree),
  },
  {
    icon: Mail,
    title: "Email Support",
    body: (
      // break-all stops long email addresses from overflowing the card on small screens
      <p className="break-all font-semibold text-slate-900 dark:text-white">
        {OFFICIAL_CONTACT_INFO.internationalEmail}
      </p>
    ),
    cta: "Send Email",
    href: `mailto:${OFFICIAL_CONTACT_INFO.internationalEmail}`,
  },
];

export default function QuickContactCards() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-10 text-slate-900 transition-colors dark:border-slate-800 dark:bg-slate-950 dark:text-white sm:py-12 lg:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {cards.map(({ icon: Icon, title, body, cta, href }) => (
            <li
              key={title}
              className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-slate-50 p-5 text-left transition-colors hover:border-orange-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-orange-700 sm:p-6"
            >
              <div className="mb-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-950/60 dark:text-orange-400">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mb-1.5 text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {title}
              </h3>

              <div className="mb-5 flex-1 !text-left text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {body}
              </div>

              <a
                href={href}
                className="inline-flex w-fit items-center gap-1.5 rounded-md py-1 text-sm font-bold text-orange-600 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 dark:text-orange-400 dark:hover:text-orange-300 dark:focus-visible:ring-offset-slate-900"
              >
                <span>{cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}