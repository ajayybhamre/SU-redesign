import {
  HiOutlineDocumentArrowDown,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineSparkles,
  HiOutlineFlag,
  HiOutlineGlobeAlt,
  HiOutlineLightBulb,
  HiOutlineTrophy,
  HiOutlineExclamationCircle,
  HiOutlineChartBar,
} from "react-icons/hi2";

const distinctivenessPdf =
  "/pdf/iqac/sustainability/distinctiveness/institutional-distinctiveness-7-3-3.pdf";

const distinctivenessSections = [
  {
    title: "Objectives of the Practice",
    icon: HiOutlineFlag,
    paragraphs: [
      "The university’s focused initiatives aim to cultivate a culture of empathy, civic engagement, and social responsibility among its community. This is achieved through direct involvement in local community service projects, legal aid camps, health awareness drives, and immediate crisis response efforts.",
      "The university also works for the overarching goal to bridge the theoretical knowledge gained within academic settings with the practical challenges faced by communities, thereby enhancing students’ and staff’s understanding and responsiveness to societal needs under the ‘Unnat Bharat Abhiyan’ which is inspired by the vision of transformational change in rural development processes by leveraging knowledge institutions.",
    ],
  },
  {
    title: "The Context",
    icon: HiOutlineGlobeAlt,
    paragraphs: [
      "In a world where societal challenges are becoming increasingly complex, educational institutions like Sandip University recognize their pivotal role in societal development. The university has taken proactive steps to extend its resources and expertise beyond the confines of its campus, directly contributing to the welfare of its surrounding communities.",
      "Whether it’s through legal aid, public health initiatives during the pandemic, or infrastructural improvements in local villages, these efforts are driven by a commitment to leverage education for societal benefit. This approach reflects a broader understanding that the value of education is not only in personal advancement but also in its potential to contribute to the common good.",
    ],
  },
  {
    title: "The Practice",
    icon: HiOutlineLightBulb,
    paragraphs: [
      "The university’s practices in this regard are both diverse and impactful. Organizing legal aid camps provides critical assistance to those who might otherwise lack access to legal resources, thus addressing an essential societal need. By adopting villages for survey and developmental work, the university directly contributes to improving living conditions and addressing local challenges through practical, hands-on work.",
      "The COVID-19 response initiatives demonstrate the university’s agility and commitment to leveraging its resources for the broader community’s health and safety during an unprecedented global crisis. Under the ‘Unnat Bharat Abhiyan’ the University is inspired by the vision of transformational change in rural development processes by leveraging knowledge institutions to help build the architecture of an Inclusive India and to have a paradigm shift in academic and research programs of the country wherein a group of dedicated faculty members and students of Sandip University work for the adopted villages in the area of rural development and appropriate technology.",
    ],
  },
  {
    title: "Evidence of Success",
    icon: HiOutlineTrophy,
    paragraphs: [
      "The tangible outcomes of these initiatives serve as a testament to their success. Improved legal literacy in Igatpuri, enhanced living conditions in adopted villages, and a robust local response to the COVID-19 pandemic are just a few examples of the positive impact these practices have had. Moreover, the increased participation of students in these activities and the positive feedback from community members highlight the reciprocal benefits of these initiatives, fostering a sense of purpose and engagement among the university community while addressing pressing societal needs.",
      "The University is registered on the online portal of ‘Unnat Bharat Abhiyan’ and has selected five villages under UBA: Anjaneri, Vadholi, Khambale, Ganeshgaon Naik, and Talwade Trimbak.",
    ],
  },
  {
    title: "Problems Encountered and Resources Required",
    icon: HiOutlineExclamationCircle,
    paragraphs: [
      "Despite their successes, these initiatives have faced challenges, particularly in terms of resource mobilization and coordination with local authorities. The pandemic posed unique challenges in ensuring the safety of volunteers and beneficiaries alike.",
      "While internationalization has added value to the university’s initiatives, it has also presented unique challenges. Coordinating between national and international students, overcoming language barriers, and aligning diverse educational backgrounds with local community needs have required careful planning. Furthermore, resource mobilization and ensuring that all participants—both national and international—have a meaningful role in the projects have been ongoing challenges.",
      "Addressing these issues has required strategic planning, strong partnerships with community stakeholders, and a commitment to continuous resource allocation. These challenges underscore the complexities of translating academic resources into practical societal benefits.",
    ],
  },
  {
    title: "Impact Analysis",
    icon: HiOutlineChartBar,
    paragraphs: [
      "The long-term impact of Sandip University’s initiatives on fostering a culture of social responsibility cannot be overstated. By involving international students, the university has also focused on enhancing cross-cultural understanding and enriched the overall educational experience. These efforts have not only addressed immediate community needs but have also enriched the educational experience for students and staff, integrating practical social service learning into the fabric of the university’s educational approach.",
      "In conclusion, Sandip University’s commitment to education and imparting social responsibility including internationalization demonstrates how academic institutions can play a transformative role in both local and global contexts in societal development. Through its targeted initiatives, the university has not only enriched the lives of its students and staff but has also made a tangible difference in the lives of those in its surrounding communities.",
    ],
  },
];

export default function IQACInstitutionalDistinctivenessPage() {
  return (
    <div className="space-y-12">
      {/* Header + Official PDF */}
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-3xl">
          <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
            Institutional Distinctiveness
          </span>
          <h3 className="mt-3 text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Title of the Practice: Empowering the Students Through Holistic
            Upskilling
          </h3>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 leading-7 text-justify">
            Sandip University focuses on social responsibility in higher
            education aiming to integrate national and international
            perspectives into its core initiatives. Its endeavors in education
            and imparting social responsibility serve as a prime example of how
            academic institutions can play a transformative role in society. By
            actively participating in community service and support activities,
            students and staff at Sandip University are encouraged to apply
            their knowledge and skills in meaningful ways, fostering a deep
            sense of social responsibility and a commitment to positive societal
            change.
          </p>
        </div>

        <a
          href={distinctivenessPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors shrink-0"
        >
          <HiOutlineDocumentArrowDown className="w-4 h-4" />
          Institutional Distinctiveness (PDF)
          <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
        </a>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {distinctivenessSections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.title}
              className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                  <Icon className="text-red-600 w-5 h-5" />
                </div>
                <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                  {sec.title}
                </h4>
              </div>
              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 leading-6 text-justify">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Download Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <HiOutlineSparkles className="text-red-600 w-6 h-6 shrink-0" />
          <div>
            <p className="text-sm font-bold text-gray-900 dark:text-white">
              NAAC Criterion 7.3 — Institutional Distinctiveness Document
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Empowering the students through holistic upskilling (Official PDF)
            </p>
          </div>
        </div>
        <a
          href={distinctivenessPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
        >
          View Document
          <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
