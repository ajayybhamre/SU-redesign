import {
  HiOutlineTrophy,
  HiOutlineDocumentCheck,
  HiOutlineShieldCheck,
  HiOutlineBookOpen,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

const naacReports = [
  {
    number: "01",
    title: "Naac Certificate",
    pdfUrl: "/approvals/naac-certificate.pdf",
    icon: HiOutlineTrophy,
  },
  {
    number: "02",
    title: "DVV Clarification Report 1",
    pdfUrl: "/pdf/iqac/naac/dvv-clarification-report-1.pdf",
    icon: HiOutlineDocumentCheck,
  },
  {
    number: "03",
    title: "DVV Clarification Report 2",
    pdfUrl: "/pdf/iqac/naac/dvv-clarification-report-2.pdf",
    icon: HiOutlineDocumentCheck,
  },
  {
    number: "04",
    title: "IIQA",
    pdfUrl: "/pdf/iqac/naac/iiqa.pdf",
    icon: HiOutlineShieldCheck,
  },
  {
    number: "05",
    title: "SSR",
    pdfUrl: "/pdf/iqac/naac/ssr.pdf",
    icon: HiOutlineBookOpen,
  },
];

export default function IQACNAACPage() {
  return (
    <div className="space-y-10">
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Accreditation &amp; Quality Reports
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white">
          Naac Reports
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {naacReports.map((report) => {
          const Icon = report.icon;
          return (
            <a
              key={report.number}
              href={report.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 hover:shadow-md rounded-2xl p-6 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold text-red-600">
                  #{report.number}
                </span>
                <p className="font-bold text-gray-900 dark:text-white leading-6 mt-0.5 mb-1">
                  {report.title}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  View Report (PDF)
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
