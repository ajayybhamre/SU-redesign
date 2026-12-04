import {
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineLightBulb,
  HiOutlineArrowTrendingUp,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

const academicPolicies = [
  {
    number: "01",
    title: "Outcome Based Education Policy",
    pdfUrl: "/pdf/iqac/academic-policy/outcome-based-education-policy.pdf",
    icon: HiOutlineAcademicCap,
  },
  {
    number: "02",
    title: "Mentor Mentee Policy",
    pdfUrl: "/pdf/iqac/academic-policy/mentor-mentee-policy.pdf",
    icon: HiOutlineUserGroup,
  },
  {
    number: "03",
    title: "Effective Learning Methods Policy",
    pdfUrl: "/pdf/iqac/academic-policy/effective-learning-methods-policy.pdf",
    icon: HiOutlineLightBulb,
  },
  {
    number: "04",
    title: "Identification of Slow, Medium and Advanced Learners Policy",
    pdfUrl: "/pdf/iqac/academic-policy/learners-slow-medium-advanced-policy.pdf",
    icon: HiOutlineArrowTrendingUp,
  },
];

export default function IQACAcademicPolicyPage() {
  return (
    <div className="space-y-10">
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Policy Documents Directory
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white">
          Official Academic Policies
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {academicPolicies.map((policy) => {
          const Icon = policy.icon;
          return (
            <a
              key={policy.number}
              href={policy.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 hover:shadow-md rounded-2xl p-6 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-red-600">
                  #{policy.number}
                </span>
                <p className="font-bold text-gray-900 dark:text-white leading-6 mt-0.5 mb-1">
                  {policy.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  View Policy (PDF)
                </p>
              </div>
              <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
