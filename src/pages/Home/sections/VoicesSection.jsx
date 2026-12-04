import { motion, useReducedMotion } from "framer-motion";

import PlacedGloballySlider from "./PlacedGloballySlider";

/* soft blurred colour blobs that drift behind the slider */
const BLOBS = [
  { cls: "left-[-8%] top-[8%] h-[420px] w-[420px] bg-[#C8102E]/35", x: [0, 60, 0], y: [0, 40, 0], d: 16 },
  { cls: "right-[-6%] top-[2%] h-[460px] w-[460px] bg-[#2E6BB5]/45", x: [0, -50, 0], y: [0, 50, 0], d: 19 },
  { cls: "bottom-[-12%] left-[28%] h-[480px] w-[480px] bg-[#FF8FA0]/50", x: [0, 70, 0], y: [0, -40, 0], d: 22 },
];

export default function VoicesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="voices"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B192C] via-[#2A4F86] to-[#F6D5DA] py-16 sm:py-24 lg:py-28"
    >
      {/* colour wash: navy-blue top melting into the brand's rose and cream */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {BLOBS.map((b) => (
          <motion.div
            key={b.cls}
            className={`absolute rounded-full blur-[110px] ${b.cls}`}
            animate={reduce ? undefined : { x: b.x, y: b.y }}
            transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FAF8F5] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div
            data-aos="fade-down"
            className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF8FA0] sm:text-xs"
          >
            Alumni success
          </div>
          <h2
            data-aos="fade-up"
            className="mt-2 text-[30px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl"
          >
            Our Students Placed Globally
          </h2>
        </div>

        <div data-aos="fade-up" data-aos-delay="150" className="mt-10 sm:mt-14">
          <PlacedGloballySlider />
        </div>
      </div>
    </section>
  );
}
