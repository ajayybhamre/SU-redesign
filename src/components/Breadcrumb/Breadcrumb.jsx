import { Link } from "react-router-dom";
import { HiChevronRight, HiOutlineHome } from "react-icons/hi2";

export default function Breadcrumb({
  badge,
  title,
  description,
  currentPage,
  image,
  trail,
}) {
  // `trail` items are { label, to? }; the last one is the current page.
  const items = trail ?? [{ label: "Home", to: "/" }, { label: currentPage }];

  return (
    <section
      className="relative flex min-h-[calc(100svh-13rem)] items-end overflow-hidden pb-12 pt-16 md:min-h-[calc(100svh-9.5rem)] md:pb-16 md:pt-20"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Light blue wash across the whole image (was /45) */}
      <div className="absolute inset-0 bg-[#081b3a]/20" />
      {/* Bottom scrim so the text stays readable (was from-black/80 via-black/50 to-black/30) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/5" />

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <span className="border-l-2 border-[var(--brand-red-600)] pl-4 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
          {badge}
        </span>

        <h1 className="mt-6 max-w-5xl font-[var(--font-display)] text-5xl font-bold leading-[1.02] text-white md:text-7xl">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-white/80">
          {description}
        </p>

        <nav aria-label="Breadcrumb" className="mt-8">
          <ol className="inline-flex max-w-full flex-wrap items-center gap-x-1 gap-y-1 rounded-lg bg-white px-4 py-2.5 text-sm shadow-lg shadow-black/25">
            {items.map((item, index) => {
              const isLast = index === items.length - 1;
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

      <div className="absolute bottom-0 left-0 h-px w-full bg-white/25" />
    </section>
  );
}