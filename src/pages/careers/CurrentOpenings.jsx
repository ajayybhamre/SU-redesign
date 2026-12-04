import { ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import heroImage from "../../assets/images/IMG_0862.webp";
import { currentOpenings } from "./careerData";

const policyUrl =
  "https://www.sandipuniversity.edu.in/jobs/images/Recruitment-Policy-HR-Manual.pdf";

export default function CurrentOpenings() {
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
              Find your next opportunity.
            </h1>
            <div className="absolute bottom-16 flex flex-col items-center">
              <h2 className="mb-4 font-[var(--font-display)] text-xl font-bold md:text-2xl">
                explore Jobs @Sandip University
              </h2>
              <a
                href="#current-openings"
                className="inline-flex items-center gap-3 rounded-full border border-white bg-transparent px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white hover:text-black"
              >
                View current openings <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="current-openings" className="bg-[var(--surface)] px-6 py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand-red-600)]">
                  Open positions
                </p>
                <h2 className="mt-4 font-[var(--font-display)] text-4xl font-bold">
                  Opportunities across our campus
                </h2>
              </div>
              <a
                href={policyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-red-700)]"
              >
                <FileText size={17} /> View recruitment policy
              </a>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] shadow-sm">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-[var(--brand-navy)] text-xs uppercase tracking-[0.14em] text-white/75">
                  <tr>
                    <th className="px-6 py-5">Sr. no.</th>
                    <th className="px-6 py-5">Position</th>
                    <th className="px-6 py-5">Department</th>
                    <th className="px-6 py-5 text-right">Application</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)] text-sm">
                  {currentOpenings.map((opening, index) => (
                    <tr key={`${opening.department}-${opening.position}`}>
                      <td className="px-6 py-5 text-[var(--ink-muted)]">{index + 1}</td>
                      <td className="max-w-md px-6 py-5 font-bold leading-6">{opening.position}</td>
                      <td className="px-6 py-5 text-[var(--ink-muted)]">{opening.department}</td>
                      <td className="px-6 py-5 text-right">
                        <Link
                          to="/jobs/career"
                          className="inline-flex items-center gap-2 font-bold text-[var(--brand-red-700)] hover:text-[var(--brand-red-600)]"
                        >
                          Apply now <ArrowRight size={15} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 rounded-2xl bg-[var(--brand-red-50)] p-6 text-sm leading-7 text-[var(--brand-red-900)]">
              Please review the recruitment policy before applying. Shortlisted
              candidates may be contacted by the relevant department for the
              next stage of the process.
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
