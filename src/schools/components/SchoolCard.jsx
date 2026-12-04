import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { schoolPath } from "../../utils/schoolPaths";

export default function SchoolCard({ school, index }) {
  const Icon = school.icon;
  const featured = index === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.04, 0.16) }}
      viewport={{ once: true }}
      className={featured ? "md:col-span-2 lg:col-span-8" : index === 1 ? "lg:col-span-4" : "lg:col-span-4"}
    >
      <Link
        to={schoolPath(school.slug)}
        className="group relative flex h-full min-h-[560px] flex-col justify-end overflow-hidden rounded-3xl bg-[var(--brand-navy)] text-white"
      >
        <img
          src={school.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#081b3a] via-[#081b3a]/70 to-[#081b3a]/10" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[var(--brand-red-600)] transition-transform duration-500 group-hover:scale-x-100" />

        <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-red-600)]">
            <Icon size={21} />
          </span>
          <span className="rounded-full border border-white/30 px-3 py-1 text-xs font-bold tracking-[0.18em] backdrop-blur-sm">{school.code}</span>
        </div>

        <div className="relative p-6 md:p-8">
          <h3 className={`font-[var(--font-display)] font-bold leading-tight ${featured ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}>{school.name}</h3>
          <p className="mt-4 line-clamp-3 max-w-2xl leading-7 text-white/75">{school.description}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 text-sm">
            <span className="text-white/75">
              <strong className="font-bold text-white">{school.programsCount}</strong> programmes · {school.levels.join(" · ")}
            </span>
            <span className="flex items-center gap-2 font-bold">
              View school <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
