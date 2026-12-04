// The banner at the top of a school page: the same look as the site's standard page banner
// (components/Breadcrumb), with a Home > Schools > <school> path and two facts underneath.
import { Link } from "react-router-dom";
import { HiChevronRight, HiOutlineHome } from "react-icons/hi2";
import { countProgrammes } from "../data/content/build";

const LEVEL_SHORT = { diploma: "Diploma", undergraduate: "UG", postgraduate: "PG", pgdacc: "PGDACC" };

export default function SchoolHero({ school }) {
  const { banner } = school;
  const levels = school.groups.map((group) => LEVEL_SHORT[group.key]).filter(Boolean).join(" · ");

  const stats = [
    { value: countProgrammes(school), label: "Programmes" },
    { value: levels, label: "Levels of study" },
  ];

  const trail = [
    { label: "Home", to: "/" },
    { label: "Schools", to: "/schools" },
    { label: school.code },
  ];

  return (
    <section
      className="relative flex min-h-[90vh] items-end overflow-hidden bg-[#0B2A5B] bg-cover bg-center pb-24 pt-36 md:min-h-screen md:bg-fixed md:pt-40 md:pb-28"
      style={{ backgroundImage: `url(${banner.image})` }}
    >
      {/* Light blue tint across the whole image */}
      <div className="absolute inset-0 bg-[#0B2A5B]/25" />
      {/* Blue gradient: stronger behind the text (left/bottom), clear on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A2463]/80 via-[#0B3D91]/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#081B3A]/60 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-red-600)]" />
          {banner.badge}
        </span>

        <h1 className="mt-6 max-w-5xl font-[var(--font-display)] text-[40px] font-bold leading-[1.05] text-white drop-shadow-[0_2px_12px_rgba(8,27,58,0.45)] sm:text-5xl md:text-6xl">
          {banner.title}
        </h1>

        {/* <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/20 bg-white/10 px-6 py-5 backdrop-blur-md transition hover:bg-white/15"
            >
              <dd className="font-[var(--font-display)] text-3xl font-bold text-white">{stat.value}</dd>
              <dt className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-white/75">{stat.label}</dt>
            </div>
          ))}
        </dl> */}

        <nav aria-label="Breadcrumb" className="mt-8">
          <ol className="inline-flex max-w-full flex-wrap items-center gap-x-1 gap-y-1 rounded-lg bg-white px-4 py-2.5 text-sm shadow-lg shadow-black/25">
            {trail.map((item, index) => {
              const isLast = index === trail.length - 1;
              const isHome = index === 0 && item.to === "/";

              return (
                <li key={`${index}-${item.label}`} className="flex items-center gap-1">
                  {index > 0 && <HiChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />}
                  {item.to && !isLast ? (
                    <Link
                      to={item.to}
                      className="flex items-center gap-1.5 rounded px-1 font-medium text-[#0B3D91] transition-colors hover:text-[var(--brand-red-600)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0B3D91]"
                    >
                      {isHome && <HiOutlineHome className="h-4 w-4 shrink-0" aria-hidden="true" />}
                      {item.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="px-1 font-semibold text-[var(--brand-red-600)]">
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[var(--brand-red-600)] via-[#0B3D91] to-transparent" />
    </section>
  );
}