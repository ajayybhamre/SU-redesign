import { HiOutlineCheckCircle, HiOutlineFlag } from "react-icons/hi2";

const aimsData = [
  "To develop a responsive and compatible system for the holistic development of university in academic and administrative domains.",
  "To promote measures for university functioning towards quality enhancement by imbibing the quality culture and converge to best practices.",
];

const objectivesData = [
  "Development and application of quality benchmarks/parameters for various academic and administrative activities of the university.",
  "Facilitating the creation of a learner-centric environment conducive to quality education and faculty maturation to adopt the required knowledge and technology for participatory teaching and learning process.",
  "Arrangement for feedback response from students, parents and other stakeholders on quality-related processes.",
  "Dissemination of information on various quality parameters of higher education.",
  "Organization of inter and intra institutional workshops, seminars on quality related themes and promotion of quality circles.",
  "Documentation of the various programmes/activities leading to quality improvement.",
  "Acting as a nodal agency of the Institution for coordinating quality-related activities, including adoption and dissemination of best practices.",
  "Development and maintenance of institutional database through MIS for the purpose of maintaining/enhancing the institutional quality.",
  "Development of Quality Culture in the University.",
  "Preparation of the Annual Quality Assurance Report (AQAR) as per guidelines and parameters of NAAC, to be submitted to NAAC.",
];

export default function IQACAimsObjectivesPage() {
  return (
    <div className="space-y-14">
      {/* Aims of IQAC */}
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Quality Assurance Framework
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-6">
          Aims of IQAC
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aimsData.map((aim, idx) => (
            <div
              key={idx}
              className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                  <HiOutlineFlag className="text-red-600 w-5 h-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Aim 0{idx + 1}
                </span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-200 leading-7">
                {aim}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Objectives */}
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Institutional Quality &amp; Continuous Improvement
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white mb-2">
          Objectives
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          IQAC will facilitate / contribute
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
          {objectivesData.map((objective, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-6"
            >
              <HiOutlineCheckCircle className="text-red-600 w-5 h-5 shrink-0 mt-0.5" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
