import { motion } from "framer-motion";
import { HiOutlineShieldCheck } from "react-icons/hi2";

import ApprovalsTable from "./groups/approvals/ApprovalsTable";
import MembershipGrid from "./groups/approvals/MembershipGrid";
import MOUsSection from "./groups/approvals/MOUsSection";

/* Section title with a small red accent bar */
const SectionHeading = ({ children }) => (
  <h4
    className="
      mb-4 flex items-center gap-2.5
      text-base font-bold text-gray-900
      dark:text-white
      sm:mb-6 sm:text-lg
    "
  >
    <span className="h-5 w-1 shrink-0 rounded-full bg-red-600" />
    {children}
  </h4>
);

/* Wrapper so wide tables / grids scroll sideways inside the card on phones
   instead of pushing the whole page wider than the screen. */
const ScrollSafe = ({ children }) => (
  <div
    className="
      -mx-4 overflow-x-auto px-4
      [scrollbar-width:thin]
      sm:mx-0 sm:px-0
    "
  >
    <div className="min-w-0">{children}</div>
  </div>
);

const ApprovalsGroup = () => {
  return (
    <div className="min-w-0 space-y-10 sm:space-y-14">
      {/* ---------- intro ---------- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="px-1 text-center"
      >
        <div
          className="
            mx-auto mb-4 flex h-12 w-12 items-center justify-center
            rounded-full bg-red-100
            dark:bg-red-900/30
            sm:mb-5 sm:h-14 sm:w-14
          "
        >
          <HiOutlineShieldCheck className="h-5 w-5 text-red-600 sm:h-6 sm:w-6" />
        </div>

        <span
          className="
            text-xs font-semibold uppercase
            tracking-[2px] text-red-600
            sm:text-sm sm:tracking-[3px]
          "
        >
          Trusted &amp; Recognised
        </span>

        <h3
          className="
            mx-auto mt-3 max-w-3xl
            text-[22px] font-bold leading-snug text-gray-900
            dark:text-white
            sm:mt-4 sm:text-3xl
            md:text-4xl md:leading-tight
          "
        >
          Approvals, Recognitions{" "}
          <br className="hidden sm:block" />
          &amp; Partnerships
        </h3>
      </motion.div>

      {/* ---------- approvals ---------- */}
      <div className="min-w-0">
        <SectionHeading>Approvals</SectionHeading>
        <ScrollSafe>
          <ApprovalsTable />
        </ScrollSafe>
      </div>

      {/* ---------- memberships ---------- */}
      <div className="min-w-0">
        <SectionHeading>Institutional Memberships</SectionHeading>
        <ScrollSafe>
          <MembershipGrid />
        </ScrollSafe>
      </div>

      {/* ---------- MOUs ---------- */}
      <div className="min-w-0">
        <SectionHeading>MOUs &amp; Partner Institutions</SectionHeading>
        <ScrollSafe>
          <MOUsSection />
        </ScrollSafe>
      </div>
    </div>
  );
};

export default ApprovalsGroup;