import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineAcademicCap,
  HiOutlineHeart,
  HiOutlineBriefcase,
  HiOutlineUserGroup,
  HiOutlineBuildingOffice2,
  HiOutlineArrowRight,
  HiOutlineDocumentArrowDown,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";
import IQACResponsiveTable from "../components/IQACResponsiveTable";
import { feedbackReportsByYear } from "../data/feedbackReportsData";

// Official Feedback Forms (routed to frontend /iqac/search-by-prn?type=1..5)
const feedbackForms = [
  {
    type: 1,
    title: "Student Feedback Form",
    subtitle: "Search by Student PRN & OTP Verification",
    icon: HiOutlineAcademicCap,
  },
  {
    type: 2,
    title: "Alumni Feedback Form",
    subtitle: "Search by Alumni PRN & OTP Verification",
    icon: HiOutlineHeart,
  },
  {
    type: 5,
    title: "Employer Feedback Form",
    subtitle: "Employer Registration & Mobile OTP Verification",
    icon: HiOutlineBriefcase,
  },
  {
    type: 3,
    title: "Teacher Feedback Form",
    subtitle: "Search by Employee ID & OTP Verification",
    icon: HiOutlineUserGroup,
  },
  {
    type: 4,
    title: "Institutional Facilities Form",
    subtitle: "Search by Employee ID & OTP Verification",
    icon: HiOutlineBuildingOffice2,
  },
];

const academicYears = [
  { key: "2023-24", label: "Academic Year 2023 - 2024" },
  { key: "2022-23", label: "Academic Year 2022 - 2023" },
  { key: "2021-22", label: "Academic Year 2021 - 2022" },
  { key: "2020-21", label: "Academic Year 2020 - 2021" },
  { key: "2019-20", label: "Academic Year 2019 - 2020" },
];

const reportColumns = [
  { key: "srNo", label: "Sr. No." },
  { key: "department", label: "Department / School" },
  { key: "reports", label: "Reports" },
];

export default function IQACFeedbackSystemPage() {
  const [selectedYear, setSelectedYear] = useState("2023-24");

  const currentYearRows = (feedbackReportsByYear[selectedYear] || []).map(
    (item) => ({
      srNo: (
        <span className="font-semibold text-red-600 whitespace-nowrap">
          {item.srNo}
        </span>
      ),
      department: (
        <span className="font-semibold text-gray-900 dark:text-white">
          {item.department}
        </span>
      ),
      reports: (
        <div className="flex flex-wrap gap-2">
          {item.links.map((lnk, idx) => (
            <a
              key={`${lnk.label}-${idx}`}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-red-50 dark:bg-red-900/25 border border-red-100 dark:border-red-900/60 px-3.5 py-1.5 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-colors"
            >
              <HiOutlineDocumentArrowDown className="w-3.5 h-3.5 shrink-0" />
              <span>{lnk.label}</span>
              <HiOutlineArrowTopRightOnSquare className="w-3 h-3 shrink-0 opacity-75" />
            </a>
          ))}
        </div>
      ),
    })
  );

  return (
    <div className="space-y-14">
      {/* Official Feedback Forms */}
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          IQAC Feedback Portal
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-6">
          Feedback System
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {feedbackForms.map((form) => {
            const Icon = form.icon;
            return (
              <Link
                key={form.type}
                to={`/iqac/search-by-prn?type=${form.type}`}
                className="group flex items-start gap-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 hover:shadow-md rounded-2xl p-6 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 dark:text-white leading-6 mb-1">
                    {form.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {form.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-red-600 font-semibold">
                    Open Form
                    <HiOutlineArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Action Taken Reports */}
      <div className="space-y-6">
        <div>
          <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
            Action Taken Reports
          </span>
          <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white">
            Feedback collected, analysed, action taken &amp; communicated to
            relevant body
          </h3>
        </div>

        {/* Academic Year Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {academicYears.map((ay) => {
            const active = selectedYear === ay.key;
            return (
              <button
                key={ay.key}
                type="button"
                onClick={() => setSelectedYear(ay.key)}
                className={`flex flex-col items-center text-center gap-2 rounded-2xl p-5 border transition-all ${
                  active
                    ? "bg-red-600 border-red-600 text-white shadow-md"
                    : "bg-gray-50 dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-800 dark:text-gray-100 hover:border-red-300 dark:hover:border-red-800"
                }`}
              >
                <HiOutlineDocumentArrowDown
                  className={`w-6 h-6 ${active ? "text-white" : "text-red-600"}`}
                />
                <span className="text-sm font-semibold">{ay.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Year Department-Wise Table */}
        <div className="space-y-4 pt-2">
          <h4 className="font-bold text-lg text-gray-900 dark:text-white">
            Feedback collected, analysed, action taken &amp; communicated to
            relevant body — {selectedYear}
          </h4>
          <IQACResponsiveTable columns={reportColumns} rows={currentYearRows} />
        </div>
      </div>
    </div>
  );
}
