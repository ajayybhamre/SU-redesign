import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Download,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import heroImage from "../../assets/images/IMG_0862.webp";
import { currentOpenings, jobCategories } from "./careerData";

const highlights = [
  {
    icon: GraduationCap,
    title: "Shape tomorrow",
    text: "Help learners turn curiosity into confidence, capability and impact.",
  },
  {
    icon: Sparkles,
    title: "Grow your research",
    text: "Work in a culture that values thoughtful scholarship and collaboration.",
  },
  {
    icon: HeartHandshake,
    title: "Belong at Sandip University",
    text: "Join an inclusive community built around people, purpose and progress.",
  },
];

export default function Careers() {
  const [activeCategory, setActiveCategory] = useState("teaching");
  const [openRole, setOpenRole] = useState(jobCategories[0].roles[0].title);
  const category = jobCategories.find((item) => item.id === activeCategory);

  return (
    <>
      <Header overlay />
      <main>
        <section
          className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black bg-cover bg-center px-6 py-28 text-center text-white"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative mx-auto flex h-full min-h-[calc(100vh-7rem)] w-full max-w-6xl flex-col items-center">
            <h1 className="absolute top-[30%] max-w-3xl text-center font-[var(--font-display)] text-4xl font-bold leading-tight md:text-5xl">
              Build a career that moves education forward.
            </h1>
            <div className="absolute bottom-16 flex flex-col items-center">
              <h2 className="mb-4 font-[var(--font-display)] text-xl font-bold md:text-2xl">
                explore Jobs @Sandip University
              </h2>
              <Link
                to="/jobs/career"
                className="inline-flex items-center gap-3 rounded-full border border-white bg-transparent px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-black"
              >
                Explore opportunities
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[var(--surface)] px-6 py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-5 md:grid-cols-3">
              {highlights.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-7"
                >
                  <Icon className="text-[var(--brand-red-600)]" size={25} />
                  <h2 className="mt-6 font-[var(--font-display)] text-2xl font-bold">
                    {title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                    {text}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10">
              <div className="mb-10 flex flex-wrap gap-3 border-b border-[var(--line)] pb-4">
                {jobCategories.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(item.id);
                      setOpenRole(item.roles[0].title);
                    }}
                    className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                      activeCategory === item.id
                        ? "bg-[var(--brand-red-600)] text-white"
                        : "bg-[var(--surface-muted)] text-[var(--ink-muted)] hover:text-[var(--brand-red-700)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mb-10 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-red-600)]">
                  {category.eyebrow}
                </p>
                <h2 className="mt-4 font-[var(--font-display)] text-4xl font-bold leading-tight md:text-5xl">
                  {category.title}
                </h2>
                {category.description && (
                  <p className="mt-4 leading-7 text-[var(--ink-muted)]">
                    {category.description}
                  </p>
                )}
              </div>
              <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-red-600)]">
                  Open positions
                </p>
                <h2 className="mt-5 font-[var(--font-display)] text-4xl font-bold leading-tight md:text-5xl">
                  Find where your expertise belongs.
                </h2>
                <p className="mt-6 leading-7 text-[var(--ink-muted)]">
                  We are looking for educators, researchers and practitioners
                  who want to make a lasting difference. Review the job details
                  and apply for the role that fits your journey.
                </p>
                <div className="mt-8 rounded-2xl bg-[var(--brand-red-50)] p-6">
                  <p className="text-sm font-bold text-[var(--brand-red-900)]">
                    Ready to take the next step?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--brand-red-900)]/75">
                    Applications are reviewed by the relevant academic school.
                  </p>
                  <Link
                    to="/jobs/career"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-red-700)]"
                  >
                    Start your application <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                {category.roles.map((role) => {
                  const isOpen = openRole === role.title;
                  return (
                    <article
                      key={role.title}
                      className={`overflow-hidden rounded-2xl border transition ${
                        isOpen
                          ? "border-[var(--brand-red-600)] bg-[var(--surface-raised)] shadow-lg"
                          : "border-[var(--line)] bg-[var(--surface-raised)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenRole(isOpen ? "" : role.title)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7"
                      >
                        <span>
                          <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[var(--brand-red-600)]">
                            {role.level}
                          </span>
                          <span className="mt-2 block font-[var(--font-display)] text-2xl font-bold">
                            {role.title}
                          </span>
                        </span>
                        <ChevronDown
                          className={`shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[var(--brand-red-600)]" : ""
                          }`}
                          size={21}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[var(--line)] px-6 pb-7 pt-5 md:px-7">
                          <ul className="mt-5 space-y-3">
                            {role.details.map((detail) => (
                              <li
                                key={detail}
                                className="flex gap-3 text-sm leading-6 text-[var(--ink-muted)]"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-red-600)]" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                          <Link
                            to={`/jobs/career?position=${encodeURIComponent(role.title)}`}
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--brand-navy)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-red-600)]"
                          >
                            Apply for {role.title}
                            <ArrowRight size={16} />
                          </Link>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
            </div>

            <div className="group mt-12 rounded-3xl border-2 border-[var(--line)] bg-[var(--surface-raised)] p-6 text-[var(--ink)] transition-colors duration-300 hover:border-[var(--brand-red-600)] md:p-10">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-red-600)]">
                    Current openings
                  </p>
                  <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold">
                    Find your place at Sandip University.
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--ink-muted)]">
                    Browse the departments currently inviting applications.
                    Every opening links to the same streamlined application.
                  </p>
                </div>
                <Link
                  to="/jobs/current-opening"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand-red-600)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[var(--brand-navy)]"
                >
                  View all openings <ArrowRight size={16} />
                </Link>
              </div>
              <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--line)]">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="bg-[var(--surface-muted)] text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    <tr>
                      <th className="px-5 py-4">Position</th>
                      <th className="px-5 py-4">Department</th>
                      <th className="px-5 py-4 text-right">Apply</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    {currentOpenings.map((opening) => (
                      <tr key={`${opening.department}-${opening.position}`} className="transition-colors hover:bg-[var(--brand-red-50)]">
                        <td className="px-5 py-4 leading-6">{opening.position}</td>
                        <td className="px-5 py-4 text-[var(--ink-muted)]">{opening.department}</td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            to={`/jobs/career?position=${encodeURIComponent(opening.position.includes("Professor") ? "Professor" : opening.position)}`}
                            className="inline-flex whitespace-nowrap rounded-full bg-[var(--brand-red-600)] px-4 py-2 text-xs font-bold text-white transition hover:bg-[var(--brand-navy)]"
                          >
                            Apply now
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <a
                href="/jobs/images/Recruitment-Policy-HR-Manual.pdf"
                download="Recruitment-Policy-HR-Manual.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-red-600)] px-5 py-3 text-sm font-bold text-[var(--brand-red-700)] transition hover:bg-[var(--brand-red-600)] hover:text-white"
              >
                Download Recruitment Policy <Download size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[var(--surface-muted)] px-6 py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand-red-600)]">
                More than a job
              </p>
              <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold">
                Make your mark at Sandip University.
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 font-bold text-[var(--brand-red-700)]"
            >
              Talk to our team <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
