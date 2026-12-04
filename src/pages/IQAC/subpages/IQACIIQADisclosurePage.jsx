import {
  HiOutlineDocumentCheck,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineDocumentArrowDown,
  HiOutlineShieldCheck,
} from "react-icons/hi2";

export default function IQACIIQADisclosurePage() {
  const officialPdfUrl =
    "/pdf/iqac/self-disclosure/self-declaration-merged.pdf";

  return (
    <div className="space-y-10">
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Official Document Archive
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-4">
          Self Disclosure Document
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify max-w-3xl">
          Official Self Disclosure document of Sandip University. Verified and
          approved by the Internal Quality Assurance Cell (IQAC) secretariat in
          compliance with statutory accreditation guidelines.
        </p>
      </div>

      {/* Document Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800 rounded-2xl p-6 transition-all">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shrink-0">
            <HiOutlineDocumentCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-red-600 mb-1">
              IIQA Self Disclosure • PDF Document
            </p>
            <p className="font-bold text-gray-900 dark:text-white">
              Self Disclosure Document
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Statutory self declaration filed for NAAC / IIQA compliance
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a
            href={officialPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
          >
            View IIQA Self Disclosure
            <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
          </a>
          <a
            href={officialPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
          >
            <HiOutlineDocumentArrowDown className="w-4 h-4" />
            Open Document
          </a>
        </div>
      </div>

      {/* Compliance strip */}
      <div className="flex flex-wrap items-center gap-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 rounded-2xl p-6">
        <HiOutlineShieldCheck className="text-red-600 w-6 h-6 shrink-0" />
        <p className="text-sm text-gray-700 dark:text-gray-200 leading-6">
          <span className="font-semibold text-gray-900 dark:text-white">
            Statutory Compliance Declaration:
          </span>{" "}
          All disclosures published in this document are authentic and verified
          by Sandip University IQAC.
        </p>
      </div>
    </div>
  );
}
