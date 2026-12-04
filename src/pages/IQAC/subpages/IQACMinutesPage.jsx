import { useState } from "react";
import {
  HiOutlineDocumentArrowDown,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";
import IQACResponsiveTable from "../components/IQACResponsiveTable";

const meetingMinutesArchive = [
  {
    srNo: "1.",
    academicYear: "2024-25",
    document: "Minutes of Meeting and Action Taken Report",
    pdfUrl: "/pdf/iqac/mom/2024-25.pdf",
  },
  {
    srNo: "2.",
    academicYear: "2023-24",
    document: "Minutes of Meeting and Action Taken Report",
    pdfUrl: "/pdf/iqac/mom/2023-24.pdf",
  },
  {
    srNo: "3.",
    academicYear: "2022-23",
    document: "Minutes of Meeting and Action Taken Report",
    pdfUrl: "/pdf/iqac/mom/2022-23.pdf",
  },
  {
    srNo: "4.",
    academicYear: "2021-22",
    document: "Minutes of Meeting and Action Taken Report",
    pdfUrl: "/pdf/iqac/mom/2021-22.pdf",
  },
  {
    srNo: "5.",
    academicYear: "2020-21",
    document: "Minutes of Meeting and Action Taken Report",
    pdfUrl: "/pdf/iqac/mom/2020-21.pdf",
  },
  {
    srNo: "6.",
    academicYear: "2019-20",
    document: "Minutes of Meeting and Action Taken Report",
    pdfUrl: "/pdf/iqac/mom/2019-20.pdf",
  },
];

const yearFilters = [
  "all",
  "2024-25",
  "2023-24",
  "2022-23",
  "2021-22",
  "2020-21",
  "2019-20",
];

const columns = [
  { key: "srNo", label: "Sr. No." },
  { key: "academicYear", label: "Academic Year" },
  { key: "documents", label: "Documents" },
  { key: "link", label: "Link" },
];

export default function IQACMinutesPage() {
  const [selectedYear, setSelectedYear] = useState("all");

  const filteredMinutes =
    selectedYear === "all"
      ? meetingMinutesArchive
      : meetingMinutesArchive.filter(
          (item) => item.academicYear === selectedYear
        );

  const rows = filteredMinutes.map((item) => ({
    srNo: (
      <span className="font-semibold text-red-600 whitespace-nowrap">
        {item.srNo}
      </span>
    ),
    academicYear: (
      <span className="font-semibold text-gray-900 dark:text-white whitespace-nowrap">
        {item.academicYear}
      </span>
    ),
    documents: (
      <span className="font-medium text-gray-800 dark:text-gray-200">
        {item.document}
      </span>
    ),
    link: (
      <a
        href={item.pdfUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
      >
        <HiOutlineDocumentArrowDown className="w-4 h-4" />
        Click Here
        <HiOutlineArrowTopRightOnSquare className="w-3.5 h-3.5" />
      </a>
    ),
  }));

  return (
    <div className="space-y-8">
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Official Proceedings Archive
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-4">
          Minutes of Meeting
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
          Official Internal Quality Assurance Cell (IQAC) Minutes of Meeting and
          Action Taken Reports organised by academic year.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {yearFilters.map((year) => (
          <button
            key={year}
            type="button"
            onClick={() => setSelectedYear(year)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              selectedYear === year
                ? "bg-black dark:bg-white text-white dark:text-black shadow-md"
                : "bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
            }`}
          >
            {year === "all" ? "All Years" : year}
          </button>
        ))}
      </div>

      <IQACResponsiveTable columns={columns} rows={rows} />
    </div>
  );
}
