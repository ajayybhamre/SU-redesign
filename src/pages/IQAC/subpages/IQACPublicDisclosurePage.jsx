import { useState } from "react";
import {
  HiOutlineDocumentArrowDown,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineAcademicCap,
  HiOutlineTrophy,
  HiOutlineUsers,
  HiOutlineClipboardDocumentList,
  HiOutlineFolderOpen,
} from "react-icons/hi2";
import IQACResponsiveTable from "../components/IQACResponsiveTable";

const newCoursesByYear = [
  {
    year: "A.Y. 2023-24",
    title: "List of New Courses introduced in A.Y. 2023-24",
    pdfUrl: "/pdf/iqac/public-disclosure/new-courses-2023-24.pdf",
  },
  {
    year: "A.Y. 2022-23",
    title: "List of New Courses introduced in A.Y. 2022-23",
    pdfUrl: "/pdf/iqac/public-disclosure/new-courses-2022-23.pdf",
  },
  {
    year: "A.Y. 2021-22",
    title: "List of New Courses introduced in A.Y. 2021-22",
    pdfUrl: "/pdf/iqac/public-disclosure/new-courses-2021-22.pdf",
  },
  {
    year: "A.Y. 2020-21",
    title: "List of New Courses introduced in A.Y. 2020-21",
    pdfUrl: "/pdf/iqac/public-disclosure/new-courses-2020-21.pdf",
  },
  {
    year: "A.Y. 2019-20",
    title: "List of New Courses introduced in A.Y. 2019-20",
    pdfUrl: "/pdf/iqac/public-disclosure/new-courses-2019-20.pdf",
  },
];

const directDisclosurePdfs = [
  {
    title:
      "Programmes with Components of Field Projects / Research Projects / Internships",
    pdfUrl:
      "/pdf/iqac/public-disclosure/programmes-field-research-internships.pdf",
  },
  {
    title: "Sports / Cultural / Technical Events",
    pdfUrl: "/pdf/iqac/public-disclosure/events.pdf",
  },
  {
    title: "Extension and Outreach Activity",
    pdfUrl: "/pdf/iqac/public-disclosure/extension-and-outreach-activity.pdf",
  },
  {
    title:
      "Certificate / Value-added Courses Offered and Online Courses of MOOCs, SWAYAM / NPTEL",
    pdfUrl: "/pdf/iqac/public-disclosure/certificate-value-added-courses.pdf",
  },
  {
    title: "List of Reserved Students A.Y. 2023-24 to 2019-20",
    pdfUrl: "/pdf/iqac/public-disclosure/reserved-students-2019-24.pdf",
  },
  {
    title: "Reservation Policy",
    pdfUrl: "/pdf/iqac/public-disclosure/reservation-policy.pdf",
  },
  {
    title: "Enrollment of Students",
    pdfUrl: "/pdf/iqac/public-disclosure/enrollment-of-students.pdf",
  },
  {
    title:
      "List of Teachers Receiving National / International Fellowship / Financial Support by Various Agencies for Advanced Studies / Research",
    pdfUrl:
      "/pdf/iqac/public-disclosure/teachers-fellowship-financial-support.pdf",
  },
];

const yearWiseCollections = [
  {
    id: "awards",
    label: "Awards & Activities",
    fullTitle:
      "Awards / Medals Won by Students for Outstanding Performance in Sports / Cultural Activities",
    description:
      "5.3.1.1. Number of awards/medals won by students for outstanding performance in sports/cultural activities at inter-university/state/national/international level (award for a team event counted as one) year-wise during the last five years.",
    icon: HiOutlineTrophy,
    items: [
      {
        year: "2023-24",
        count: "39",
        title: "Awards & Medals in Sports / Cultural Activities (A.Y. 2023-24)",
        pdfUrl: "/pdf/iqac/public-disclosure/awards/2023-24.pdf",
      },
      {
        year: "2022-23",
        count: "46",
        title: "Awards & Medals in Sports / Cultural Activities (A.Y. 2022-23)",
        pdfUrl: "/pdf/iqac/public-disclosure/awards/2022-23.pdf",
      },
      {
        year: "2021-22",
        count: "41",
        title: "Awards & Medals in Sports / Cultural Activities (A.Y. 2021-22)",
        pdfUrl: "/pdf/iqac/public-disclosure/awards/2021-22.pdf",
      },
      {
        year: "2020-21",
        count: "22",
        title: "Awards & Medals in Sports / Cultural Activities (A.Y. 2020-21)",
        pdfUrl: "/pdf/iqac/public-disclosure/awards/2020-21.pdf",
      },
      {
        year: "2019-20",
        count: "02",
        title: "Awards & Medals in Sports / Cultural Activities (A.Y. 2019-20)",
        pdfUrl: "/pdf/iqac/public-disclosure/awards/2019-20.pdf",
      },
    ],
  },
  {
    id: "bom",
    label: "Sanctioned Post",
    fullTitle: "Board of Management (BOM) Sanctioned Posts",
    description:
      "Official Board of Management (BOM) sanctioned faculty posts across academic years.",
    icon: HiOutlineClipboardDocumentList,
    items: [
      {
        year: "2023-24",
        title: "BOM Sanctioned post for the Academic Year 2023-24",
        pdfUrl: "/pdf/iqac/public-disclosure/bom/2023-24.pdf",
      },
      {
        year: "2022-23",
        title: "BOM Sanctioned post for the Academic Year 2022-23",
        pdfUrl: "/pdf/iqac/public-disclosure/bom/2022-23.pdf",
      },
      {
        year: "2021-22",
        title: "BOM Sanctioned post for the Academic Year 2021-22",
        pdfUrl: "/pdf/iqac/public-disclosure/bom/2021-22.pdf",
      },
      {
        year: "2020-21",
        title: "BOM Sanctioned post for the Academic Year 2020-21",
        pdfUrl: "/pdf/iqac/public-disclosure/bom/2020-21.pdf",
      },
      {
        year: "2019-20",
        title: "BOM Sanctioned post for the Academic Year 2019-20",
        pdfUrl: "/pdf/iqac/public-disclosure/bom/2019-20.pdf",
      },
    ],
  },
  {
    id: "seats",
    label: "Student Strength",
    fullTitle: "First-Year Enrolled Student Strength",
    description:
      "Year-wise first-year enrolled student strength records across Sandip University programmes.",
    icon: HiOutlineUsers,
    items: [
      {
        year: "2023-24",
        title: "Student Strength A.Y. 2023-2024",
        pdfUrl: "/pdf/iqac/public-disclosure/seats/2023-24.pdf",
      },
      {
        year: "2022-23",
        title: "Student Strength A.Y. 2022-2023",
        pdfUrl: "/pdf/iqac/public-disclosure/seats/2022-23.pdf",
      },
      {
        year: "2021-22",
        title: "Student Strength A.Y. 2021-2022",
        pdfUrl: "/pdf/iqac/public-disclosure/seats/2021-22.pdf",
      },
      {
        year: "2020-21",
        title: "Student Strength A.Y. 2020-2021",
        pdfUrl: "/pdf/iqac/public-disclosure/seats/2020-21.pdf",
      },
      {
        year: "2019-20",
        title: "Student Strength A.Y. 2019-2020",
        pdfUrl: "/pdf/iqac/public-disclosure/seats/2019-20.pdf",
      },
    ],
  },
  {
    id: "rc",
    label: "List of Reserved Category Student",
    fullTitle: "List of Reserved Category Students",
    description:
      "Official year-wise list of students admitted under reserved categories.",
    icon: HiOutlineAcademicCap,
    items: [
      {
        year: "2023-24",
        title: "Reserved Category Student List A.Y. 2023-24",
        pdfUrl: "/pdf/iqac/public-disclosure/rc/2023-24.pdf",
      },
      {
        year: "2022-23",
        title: "Reserved Category Student List A.Y. 2022-23",
        pdfUrl: "/pdf/iqac/public-disclosure/rc/2022-23.pdf",
      },
      {
        year: "2021-22",
        title: "Reserved Category Student List A.Y. 2021-22",
        pdfUrl: "/pdf/iqac/public-disclosure/rc/2021-22.pdf",
      },
      {
        year: "2020-21",
        title: "Reserved Category Student List A.Y. 2020-21",
        pdfUrl: "/pdf/iqac/public-disclosure/rc/2020-21.pdf",
      },
      {
        year: "2019-20",
        title: "Reserved Category Student List A.Y. 2019-20",
        pdfUrl: "/pdf/iqac/public-disclosure/rc/2019-20.pdf",
      },
    ],
  },
];

export default function IQACPublicDisclosurePage() {
  const [activeCollectionId, setActiveCollectionId] = useState("awards");
  const activeCollection =
    yearWiseCollections.find((c) => c.id === activeCollectionId) ||
    yearWiseCollections[0];

  const hasCount = Boolean(activeCollection.items[0]?.count);
  const tableColumns = hasCount
    ? [
        { key: "year", label: "Academic Year" },
        { key: "count", label: "Awards / Medals Count" },
        { key: "title", label: "Document" },
        { key: "link", label: "Link" },
      ]
    : [
        { key: "year", label: "Academic Year" },
        { key: "title", label: "Document" },
        { key: "link", label: "Link" },
      ];

  const tableRows = activeCollection.items.map((item) => ({
    year: (
      <span className="font-semibold text-red-600 whitespace-nowrap">
        {item.year}
      </span>
    ),
    ...(hasCount
      ? {
          count: (
            <span className="inline-flex items-center rounded-full bg-red-50 dark:bg-red-900/30 px-3 py-1 text-xs font-bold text-red-700 dark:text-red-300">
              {item.count}
            </span>
          ),
        }
      : {}),
    title: (
      <span className="font-medium text-gray-900 dark:text-white">
        {item.title}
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
    <div className="space-y-14">
      {/* 1. New Courses Introduced Across all Programs */}
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Public Disclosure
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-6">
          New Courses Introduced Across All Programs
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {newCoursesByYear.map((course) => (
            <a
              key={course.year}
              href={course.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 hover:shadow-md rounded-2xl p-6 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                <HiOutlineDocumentArrowDown className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-red-600">
                  {course.year}
                </span>
                <p className="font-bold text-gray-900 dark:text-white leading-6 mt-0.5 mb-1">
                  {course.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  View Document (PDF)
                </p>
              </div>
              <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
            </a>
          ))}
        </div>
      </div>

      {/* 2. Institutional & Statutory Disclosure Documents */}
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Statutory Documents
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-6">
          Academic, Enrolment &amp; Outreach Disclosures
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {directDisclosurePdfs.map((doc) => (
            <a
              key={doc.title}
              href={doc.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 hover:shadow-md rounded-2xl p-6 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                <HiOutlineFolderOpen className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 dark:text-white leading-6 mb-1">
                  {doc.title}
                </p>
                <p className="text-xs text-red-600 font-semibold">
                  Open PDF Document
                </p>
              </div>
              <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-gray-400 shrink-0 mt-1" />
            </a>
          ))}
        </div>
      </div>

      {/* 3. Year-Wise Sub-Collections (Awards, Sanctioned Post, Student Strength, Reserved Category) */}
      <div id="public-disclosure-collections" className="space-y-6">
        <div>
          <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
            Year-Wise Archives
          </span>
          <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white">
            Awards, Sanctioned Posts, Student Strength &amp; Reserved Category
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {yearWiseCollections.map((col) => {
            const Icon = col.icon;
            const active = col.id === activeCollection.id;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveCollectionId(col.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  active
                    ? "bg-black dark:bg-white text-white dark:text-black shadow-md"
                    : "bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {col.label}
              </button>
            );
          })}
        </div>

        <div className="bg-gray-50 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          <div>
            <h4 className="font-bold text-lg text-gray-900 dark:text-white">
              {activeCollection.fullTitle}
            </h4>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300 leading-6">
              {activeCollection.description}
            </p>
          </div>

          <IQACResponsiveTable columns={tableColumns} rows={tableRows} />
        </div>
      </div>
    </div>
  );
}
