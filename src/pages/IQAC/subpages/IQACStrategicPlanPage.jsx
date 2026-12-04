import {
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineBeaker,
  HiOutlineSparkles,
  HiOutlineBuildingOffice2,
  HiOutlineClipboardDocumentList,
  HiOutlineBriefcase,
  HiOutlineRocketLaunch,
  HiOutlineBuildingLibrary,
  HiOutlineHeart,
  HiOutlineCheckCircle,
  HiOutlineDocumentArrowDown,
  HiOutlineArrowTopRightOnSquare,
} from "react-icons/hi2";

const strategicPlanPdf =
  "/pdf/iqac/strategic-plan/strategic-plan-and-achievements.pdf";

const strategicSections = [
  {
    title: "Development of Curriculum for OBE",
    icon: HiOutlineAcademicCap,
    points: [
      "To develop the curriculum and initiate the new courses at Diploma, Under Graduate, and Post Graduate with a philosophy of Outcome Based Education.",
      "To develop and offer the program in liaison with industry for futuristic trends of education.",
      "To promote the holistic approach for overall development of an individual and socially responsible citizens.",
      "To design the curriculum of these courses to converge with better employment opportunities.",
      "To design the curriculum of the courses to stimulate the appetite for knowledge and pursue higher education by continuing education.",
      "To design the curriculum of the courses leading to inculcate an entrepreneurship aptitude.",
    ],
  },
  {
    title: "Faculty Development",
    icon: HiOutlineUserGroup,
    points: [
      "To recruit competent and skilled Faculty preferably from premier and renowned Institutions like IISER, IIT & NIT possessing PhD Degree.",
      "To encourage Faculty participation in Development Programs like Seminar, Conference, STTP, workshops, etc.",
      "To engage Faculty in various activities related to University Examination such as Paper Setter, Subject Expert, Subject Chairman, Member of Board of Studies, etc.",
      "To organize Faculty Development Program once in an academic year.",
      "To identify the Core Skills of faculties and map them into various committees for productive outcomes like research, consultancy, etc.",
      "To initiate Professional Membership through various Industry & Research Bodies.",
      "To enhance Industry Institute Interaction of faculty members & students.",
    ],
  },
  {
    title: "Research & Innovation",
    icon: HiOutlineBeaker,
    points: [
      "To undertake goal oriented research which is competitive and relevant to commercial / social benefits.",
      "To establish Research centers / Laboratories of eminence in Collaboration with various agencies / Industries.",
      "To encourage students & faculty members to participate in National & International events related to research.",
      "To promote faculty members for qualification up-gradation.",
      "To increase Research Publications in reputed journals embarked with standards and benchmarks in the field of research.",
      "To provide financial support to commercially viable Products/Processes/Services.",
      "To motivate Faculty to get research grants from various Government & Non-Government agencies.",
    ],
  },
  {
    title: "Student Development",
    icon: HiOutlineSparkles,
    points: [
      "To conduct Technical Hackathons / social events to address various issues arising in mega events to develop the problem solving approach amongst the students’ fraternity.",
      "To encourage practices recommended by Savitribai Phule Pune University statutes: Students Welfare Cell, Grievance Handling Cell, National Service Scheme, and Games and Sports.",
      "To encourage formation of clubs: Competitive Exam Guidance Club (GATE/GRE/TOEFL/CAT), Foreign Language Development Center (German or Japanese), Art Circle, Student Associations, Institutional Social Responsibility, Communication & Personality Development Club, and Professional Development Club.",
      "To provide Need based courses to students.",
    ],
  },
  {
    title: "Infrastructure Development",
    icon: HiOutlineBuildingOffice2,
    points: [
      "To develop state-of-the-art facilities.",
      "To deploy ICT tools in every classroom for enhancement of teaching learning process.",
      "To use AICTE recommended open source software.",
      "To upgrade labs in collaboration with the industries.",
      "To ensure girls and boys Hostels with all essential facilities like centralized dining, Green Gym, Indoor Games etc.",
      "To develop Playgrounds for major outdoor games like Cricket, Football, Volleyball, Hockey, etc.",
      "To ensure optimum utilization and maintenance of infrastructure.",
    ],
  },
  {
    title: "Admission",
    icon: HiOutlineClipboardDocumentList,
    points: [
      "To visit schools & colleges to give career guidance seminar.",
      "To conduct Talent Hunt examination in schools & colleges of Maharashtra and other States.",
      "To organize Campus Visits of XIIth Science Students from Various Districts of Maharashtra & other States.",
      "To set up Information Centre (IC) in various Districts of different States.",
    ],
  },
  {
    title: "Placement",
    icon: HiOutlineBriefcase,
    points: [
      "To expand employer engagement in Fortune 500 companies, blue chip companies, public sector organizations and entrepreneurial initiatives.",
      "To map students inclination for placements, higher studies and entrepreneurship.",
      "To sharpen Employability Skills of students.",
      "To identify and evaluate industry trends with employers.",
      "To actively engage with employers, seeking experienced graduate students and diverse international student population.",
      "To expand global career opportunities for students.",
      "To organize Pool campus and off campus for students.",
      "To explore the possibility of International Placements.",
    ],
  },
  {
    title: "Entrepreneurship",
    icon: HiOutlineRocketLaunch,
    points: [
      "To set up innovative Entrepreneurship Development Cell.",
      "To get Grants from Various Government Organization for conducting workshops on Entrepreneurship.",
      "To motivate and create an environment for students to be an Entrepreneur.",
    ],
  },
  {
    title: "Industry Interaction",
    icon: HiOutlineBuildingLibrary,
    points: [
      "To collaborate with industry for organizing workshops, conferences, HR Meet and symposia.",
      "To arrange experts from industry to deliver lectures on the current trends.",
      "To sign MoUs with industries for mutual benefit of Industry & Institution.",
    ],
  },
  {
    title: "Community Development",
    icon: HiOutlineHeart,
    points: [
      "To conduct technical workshops for tackling various issues arising during religious festival such as Kumbhamela.",
      "To conduct seminar & workshops in Urban & Rural areas for Women Empowerment.",
      "To undertake various awareness programs on Road Safety.",
      "To conduct NSS camp in rural areas for Health and Social awareness.",
      "To celebrate International Yoga Day for human health awareness.",
      "To conduct awareness camp on Computer Literacy, Cyber Security, Cyber Crime etc.",
      "To undertake Tree plantation programs regularly to contribute towards green Environment.",
      "To organize various Health Check up camps, Eye Check up, Blood Donation Camps on Foundation Day, Hon. Chairman Sir’s Birthday and other occasions.",
    ],
  },
];

export default function IQACStrategicPlanPage() {
  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
            Institutional Roadmap
          </span>
          <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white">
            Strategic Plan &amp; Achievements
          </h3>
        </div>

        <a
          href={strategicPlanPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
        >
          <HiOutlineDocumentArrowDown className="w-4 h-4" />
          Strategic Plan (PDF)
          <HiOutlineArrowTopRightOnSquare className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {strategicSections.map((sec) => {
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

              <ul className="space-y-2.5">
                {sec.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300 leading-6"
                  >
                    <HiOutlineCheckCircle className="text-red-600 w-5 h-5 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
