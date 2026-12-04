import {
  HiOutlineAcademicCap,
  HiOutlineBuildingOffice2,
  HiOutlineUserGroup,
  HiOutlineComputerDesktop,
  HiOutlineClipboardDocumentCheck,
  HiOutlineArrowTrendingUp,
  HiOutlineLightBulb,
} from "react-icons/hi2";
import aboutImg from "../../../assets/images/about-entrance.jpg";

const focusAreas = [
  {
    icon: HiOutlineAcademicCap,
    title: "Academic Development",
    text: "New curriculum commencement, NEP-2020 rollout, and employer-driven course modifications.",
  },
  {
    icon: HiOutlineBuildingOffice2,
    title: "Administrative Development",
    text: "Administrative domain recommendations and valuable inputs to Governing Body and Board of Management.",
  },
  {
    icon: HiOutlineUserGroup,
    title: "Faculty Development",
    text: "Qualification up-gradation, conference & seminar sponsorships, seed money, and research funding.",
  },
  {
    icon: HiOutlineComputerDesktop,
    title: "Infrastructure & IT Facilities",
    text: "Development of physical infrastructure, IT facility upgrades, and rich library knowledge resources.",
  },
  {
    icon: HiOutlineClipboardDocumentCheck,
    title: "Academic Audits",
    text: "Executing audits to bridge curriculum gaps through Value Addition, Skill Development & Certification programs.",
  },
  {
    icon: HiOutlineArrowTrendingUp,
    title: "Student Progression",
    text: "Nurturing placement outcomes, higher education pathways, competitive exams, and entrepreneurial startups.",
  },
];

export default function IQACAboutPage() {
  return (
    <div className="space-y-16">
      {/* Overview split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
            Official Mandate
          </span>
          <h3 className="mt-4 text-2xl md:text-4xl font-bold text-gray-900 dark:text-white">
            About IQAC
          </h3>
          <p className="mt-5 text-sm text-gray-600 dark:text-gray-300 leading-8 text-justify">
            IQAC is one of the body that plays vital role in overall development
            of the University. It strengthens the academic domain as well as
            suggests the modification in administrative domain. This cell
            forecasts the need of industry and society and provides the valuable
            inputs to various statutory bodies like Governing Body and Board of
            Management. The recommendations given by IQAC includes the
            commencement of new curriculums, modifications in the existing
            curriculum to cater to the need of employers, implementation of ‘New
            Education Policy (NEP) – 2020’ for all the programs offered by
            University. The faculty development strategies also come under the
            purview of this committee that includes qualification up-gradation,
            promotion in service, sponsorship for attending the conferences,
            workshops, seminars, research funding, seed money for research etc.
            The committee also suggests the development of infrastructure,
            up-gradation of IT facilities, availability of rich knowledge
            resources in library etc. In addition, this committee executes the
            academic audits that helps to identify the gaps in curriculum which
            converges to Value Addition Program, skill based programs, global
            certification programs and entrepreneurship development programs.
            This initiative nurtures the progression of students in terms of
            placement, higher studies, competitive examinations and start ups.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-slate-700">
          <img
            src={aboutImg}
            alt="Sandip University Quality Governance"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Core Objective & Commitment */}
      <div className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl px-6 py-10 md:px-12 md:py-14 text-center shadow-md">
        <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-6">
          <HiOutlineLightBulb className="text-red-600 w-6 h-6" />
        </div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Core Objective &amp; Commitment
        </span>
        <p className="mt-5 text-gray-900 dark:text-white text-xl md:text-2xl font-semibold leading-snug max-w-3xl mx-auto">
          Nurturing student progression in placements, higher studies,
          competitive examinations, and startups through outcome-based
          continuous quality enhancement.
        </p>
      </div>

      {/* Core Focus Areas */}
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Key Dimensions
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-6">
          Core Focus Areas
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {focusAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                  <Icon className="text-red-600 w-6 h-6" />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                  {area.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-6">
                  {area.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
