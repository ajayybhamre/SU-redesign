// "Explore SOPS" page content. Sources: the Word file supplied for the page (USPs, research publications, achievements,
// faculty, vision & mission), the three VAP course slides, sandipuniversity.edu.in/pharma/commonpage.php (event titles)
// and the school page (FAQ), plus the PDFs and photos supplied for the school.
// Sections show in the order below, and only these are on the page.

import { books, facultyCerts, missions, papers, papers2, patents, phd, presented, student, studentCols, team, usps, vision } from "./sopsWord";
import events from "./sopsEvents";
import { image, imagesIn, pdf } from "./sopsAssets";

const pad = (n) => String(n).padStart(2, "0");
const table = (heading, { cols, rows }) => ({ heading, wide: true, columns: cols, rows });

// ---- Value added programmes (supplied slides) ------------------------------------------
const VAP_COURSES = [
  {
    semester: "I",
    title: "Basics of Python Programming for Pharmaceutical Sciences",
    modules: [
      "Introduction to programming and Python",
      "Importance of Python in pharmaceutical sciences",
      "Installation of Python and IDEs (Jupyter Notebook, Spyder, VS Code)",
      "Writing first Python program",
      "Basic syntax and comments",
      "Variables and data types",
    ],
    objectives: [
      "Understand the fundamental concepts of Python programming and its role in pharmaceutical sciences.",
      "Develop problem-solving skills using Python syntax, operators, and control structures.",
      "Apply Python data structures for pharmaceutical data organization.",
      "Analyze pharmaceutical and healthcare datasets using basic Python libraries.",
    ],
    outcomes: [
      "Students will be able explain the fundamentals of Python programming in pharmaceutical sciences.",
      "Write basic Python programs using variables, operators, and control statements.",
      "Implement data structures for pharmaceutical data handling.",
    ],
  },
  {
    semester: "III",
    title: "AI & Data Analytics in Drug Discovery and Healthcare",
    modules: [
      "Basics of Artificial Intelligence and Machine Learning",
      "Introduction to Big Data in Pharmaceutical Sciences",
      "Importance of Data Analytics in Clinical Decision Making",
    ],
    objectives: [
      "Understand the basic concepts of Artificial Intelligence (AI), Machine Learning (ML), and Data Analytics in pharmaceutical sciences.",
      "Explain the role of AI in drug discovery, development, and personalized medicine.",
      "Introduce students to healthcare datasets and data visualization techniques.",
      "Build basic skills in data handling, interpretation, and decision-making in pharmaceutical research.",
    ],
    outcomes: [
      "Explain the fundamentals of AI, machine learning, and data analytics in healthcare.",
      "Analyze healthcare and pharmaceutical datasets using basic analytical tools.",
      "Apply AI concepts in pharmacovigilance, diagnostics, and personalized medicine.",
    ],
  },
  {
    semester: "V",
    title: "Generative AI in Pharmaceutical Sciences",
    modules: [
      "Basics of Artificial Intelligence, Machine Learning, and Deep Learning",
      "Evolution and types of Generative AI",
      "Large Language Models (LLMs) and Natural Language Processing (NLP)",
      "Scope and future of AI in healthcare and pharmacy",
    ],
    objectives: [
      "Understand the fundamentals of Artificial Intelligence (AI), Machine Learning (ML), and Generative AI and their role in pharmaceutical sciences.",
      "Explore applications of generative AI in drug discovery, formulation development, pharmacovigilance, and regulatory documentation.",
      "Apply generative AI in pharmaceutical marketing, patient counseling, and healthcare communication.",
    ],
    outcomes: [
      "Explain the principles and working of generative AI in pharmaceutical applications.",
      "Utilize AI tools for drug discovery, formulation development, and pharmacovigilance.",
      "Apply generative AI for scientific writing, literature review, and research documentation.",
      "Evaluate AI-generated outputs critically for accuracy, reliability, and compliance.",
    ],
  },
];

export default {
  usps: {
    heading: usps.intro[0],
    body: usps.intro[1],
    groups: [
      { heading: usps.intro[2], items: usps.list },
      { heading: "Key Points", items: usps.keys },
    ],
    tables: [
      {
        heading: "Placement Opportunities",
        wide: true,
        columns: usps.placeHead,
        rows: usps.place,
      },
    ],
  },

  visionMission: {
    heading: "Vision & Mission",
    groups: [
      { heading: "Vision", body: vision },
      { heading: "Mission", items: missions },
    ],
  },

  team: {
    title: "Our Team",
    heading: "School of Pharmaceutical Sciences Faculties",
    people: team,
  },

  vap: {
    title: "VAP / Certification",
    heading: "VAP / Certification",
    body: "Value added courses for B.Pharm students, A.Y. 2026-27 – School of Pharmaceutical Sciences. Each course is 30 hours, offered with the agency Six Ladder.",
    tables: [
      {
        heading: "Value Added Courses – B.Pharm, A.Y. 2026-27",
        wide: true,
        columns: ["Semester", "Value Added Course", "Course Duration", "Agency", "Modules"],
        rows: VAP_COURSES.map((c) => [c.semester, c.title, "30 HRS", "Six Ladder", c.modules.map((m) => `• ${m}`).join("\n")]),
      },
    ],
    groups: VAP_COURSES.flatMap((c) => [
      { heading: `Semester ${c.semester} – ${c.title}: Course objective`, items: c.objectives },
      { heading: `Semester ${c.semester} – ${c.title}: Course outcome`, items: c.outcomes },
    ]),
  },

  research: {
    heading: "Research Publication",
    tables: [
      table("Research / Review Papers Published", papers),
      table("Research / Review Papers Published – with Department", papers2),
      table("Papers / Posters Presented", presented),
      table("Book / Book Chapters", books),
      table("Patents", patents),
    ],
  },

  achievements: {
    heading: "Achievements",
    imageGroups: [
      {
        heading: "Faculty Achievements",
        images: Array.from({ length: facultyCerts }, (_, i) => ({ image: image(`faculty-achievements/${pad(i + 1)}.jpg`), alt: `Faculty achievement certificate ${i + 1}` })).filter((x) => x.image),
      },
    ],
    tables: [
      table("PhD Students", phd),
      {
        heading: "Students Achievements",
        wide: true,
        columns: studentCols,
        rows: student.map(([no, details, file]) => [no, details, { label: "View Details", url: pdf(`student-achievements/${file}`) }]),
      },
    ],
  },

  events: {
    type: "eventReports",
    heading: "Departmental Events",
    groups: events,
  },

  gallery: {
    heading: "Departmental Gallery",
    images: imagesIn("gallery/").map(({ url }, index) => ({ image: url, alt: `SOPS departmental gallery photo ${index + 1}` })),
  },

  board: {
    title: "Board of Studies",
    heading: "Board of Studies",
    links: [{ label: "Board of Studies Members (signed)", url: pdf("board-of-studies.pdf") }],
  },

  organogram: {
    heading: "Organogram",
    links: [{ label: "School of Pharmaceutical Sciences Organogram", url: pdf("organogram.pdf") }],
  },

  calendar: {
    title: "Academic Calendar",
    heading: "Academic Calendar & Calendar of Events A.Y. 2026-27",
    links: [{ label: "Academic Calendar & Calendar of Events A.Y. 2026-27", url: pdf("academic-calendar-2026-27.pdf") }],
  },

  // Answers are a plain-words summary of the school page's FAQ, not word for word.
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What are the pharmacy programs available in Sandip University post 12th?",
        answer:
          "After 12th Science you can take D.Pharm or B.Pharm at the School of Pharmaceutical Sciences, both approved by AICTE and PCI. After B.Pharm you can go on to M.Pharm in Pharmaceutics, Pharmacology, Pharmaceutical Quality Assurance or Industrial Pharmacy. B.Pharm students can also earn certificates in Python, AI in drug discovery and Generative AI.",
      },
      {
        question: "What are the placements after graduation?",
        answer:
          "Placement drives are held every year with reputed companies. B.Pharm graduates work in production, quality control, clinical research or medical sales, with an average package of ₹2–4.0 LPA. M.Pharm graduates work in research, quality control, regulatory affairs or CROs, with an average package of ₹3–5.80 LPA.",
      },
      {
        question: "What scholarships does Sandip University provide to Pharmacy students?",
        answer:
          "Merit, sports and special-category scholarships are available. Maharashtra State students scoring 90%, 85–89.99% or 75–84.99% in the qualifying exam get a 100%, 75% or 50% tuition waiver. Sports achievers can get a 100% waiver, and wards of freedom fighters, armed forces and police, and students moving from Sandip Foundation institutes, get 10–25%. Merit scholarships continue with a CGPA of 7.5 and 75% attendance.",
      },
      {
        question: "What are the career opportunities after completing the B.Pharm Program at Sandip University?",
        answer:
          "Careers include hospital or community pharmacist, research scientist, clinical research associate, drug inspector, quality control analyst and regulatory affairs officer. Graduates can also work with pharmaceutical manufacturers, open their own pharmacy, or go on to M.Pharm, PhD or teaching.",
      },
      {
        question: "Do you require NEET or MHT-CET for B.Pharm course at Sandip University?",
        answer:
          "NEET is not required. Admission is based on your Class 12 marks and the university's SU-JEE entrance test, and MHT-CET scores are also considered. Sandip is a private university, so it does not use the state CAP rounds. Check the admissions website or helpline for the 2026-27 test dates.",
      },
      {
        question: "What will be the fees of the B.Pharm program at Sandip University in the year 2026-27?",
        answer: "The fee is ₹1,35,000 a year (₹1,25,000 academic fee plus ₹10,000 special fees), ₹5,40,000 over four years. Hostel and mess fees are not included.",
      },
      {
        question: "What are the eligibility criteria for B.Pharm at Sandip University?",
        answer:
          "You need to have passed Class 12 or an equivalent exam with English, Physics, Chemistry and either Mathematics or Biology. The course runs for 4 years (8 semesters). The admissions office can tell you about selection and dates.",
      },
      {
        question: "Are Sandip University's School of Pharmaceutical Sciences and SIPS the same?",
        answer:
          "No. Sandip Institute of Pharmaceutical Sciences (SIPS) is a college affiliated with Savitribai Phule Pune University and admits students through MHT-CET and CAP rounds. The School of Pharmaceutical Sciences is part of Sandip University, awards the university's own degrees and admits through SU-JEE. Fees, admissions and placements differ.",
      },
      {
        question: "What are the placement opportunities and salary packages for B. Pharm & M. Pharm students?",
        answer:
          "B.Pharm graduates start at ₹1.8–4 lakh a year as clinical research associates, drug inspectors, toxicologists, medical sales representatives, or in production, quality control and medical devices. M.Pharm graduates start at ₹2.2–4.8 lakh a year in research, quality control, production, regulatory affairs and CROs. Some start their own business or teach after further study.",
      },
      {
        question: "Is Sandip University good for pharmacy studies?",
        answer:
          "The university is PCI-approved and NAAC accredited, with a large residential campus near Nashik's industrial zone. It offers D.Pharm, B.Pharm, M.Pharm and PhD programs, labs, a training and placement cell and merit-based scholarships. It is still worth comparing fees, faculty and placements with other universities before deciding.",
      },
    ],
  },
};
