// Course-specific content for: /computer-science/btech-ai-and-machine-learning
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/cse-aiml (not /public).
// Lab photos, the Programme Outcomes, the CO/PO/PSO PDF, MoU's, PAQIC and the fee eligibility
// wording are shared with the B.Tech CSE page (computer-science-engineering.js) and reused from there.
import { Landmark } from "lucide-react";
import cse from "./computer-science-engineering.js";
import syllabusSem3 from "../../../../assets/pdfs/cse-aiml/btech-aiml-sem-iii.pdf";
import syllabusSem5 from "../../../../assets/pdfs/cse-aiml/btech-aiml-sem-v.pdf";
import academicCalendar from "../../../../assets/pdfs/cse-aiml/academic-calendar-2024-25.pdf";
import boardOfStudies from "../../../../assets/pdfs/cse-aiml/board-of-studies.pdf";

const feeProgramme = (index, group, title, facts) => ({
  group,
  title,
  facts,
  fees: [
    { label: "Academic Fees Per Year (INR)", value: "Rs 1,95,000/-" },
    { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000 /-" },
  ],
  total: { label: "Fees Per Year", value: "Rs 2,05,000/-" },
  linkWords: cse.fees.programmes[index].linkWords,
  eligibility: cse.fees.programmes[index].eligibility,
});

export default {
  overview: {
    heading: "About Artificial Intelligence and Machine Learning",
    body: [
      "Sandip University helps students receive industry-relevant, world-class education in AI and machine learning. Sandip University's B.Tech in Artificial Intelligence and Machine Learning covers the core concepts of machine learning and the fundamentals of artificial intelligence. It enables students to provide solutions to scientific, technical, and complex real-world problems. The program aims to teach students the basic concepts of Artificial Intelligence, Knowledge Representation, Intelligent Agents, Natural Language Processing, Machine Learning, Cognitive Modeling, and the application of Artificial Intelligence in Blockchain and other technologies. Also, students can develop programming skills, mathematical reasoning skills, and communication skills.",
    ],
  },

  visionMission: {
    title: "Vision & Mission",
    heading: "Vision & Mission",
    body: "Department of Computer Science and Engineering",
    groups: [
      {
        heading: "Vision",
        body: "To be a globally recognized Department of Artificial Intelligence and Machine Learning that excels in teaching–learning, research, innovation, and ethical AI practices.",
      },
      {
        heading: "Mission",
        items: [
          "M1: To impart quality education in Artificial Intelligence and Machine Learning through strong theoretical foundations and hands-on experiential learning.",
          "M2: To produce competent, industry-ready AIML engineers with professional ethics, critical thinking, and lifelong learning abilities.",
          // As pasted: the main site's M3 is empty and repeats the M2 sentence below it. Replace with the real M3 when available.
          "M3: To produce competent, industry-ready AIML engineers with professional ethics, critical thinking, and lifelong learning abilities.",
        ],
      },
    ],
  },

  calendar: {
    title: "Academic Calendar",
    heading: "Academic Calendar",
    links: [{ label: "Academic Calendar (2024 –25)", url: academicCalendar }],
  },

  syllabus: {
    heading: "Syllabus",
    table: {
      headGroups: [
        { label: "Second Year B.TECH", span: 2 },
        { label: "Third Year B.TECH", span: 2 },
        { label: "Final Year B.TECH", span: 2 },
      ],
      columns: ["SEM-III", "SEM-IV", "SEM-V", "SEM-VI", "SEM-VII", "SEM-VIII"],
      rows: [
        [
          { label: "Syllabus (2026 Pattern)", url: syllabusSem3 },
          "–",
          { label: "Syllabus (2024 Pattern)", url: syllabusSem5 },
          "–",
          // Final-year syllabus PDF not supplied yet — shown as "Coming soon".
          { label: "Syllabus (2023 Pattern)", url: "#" },
          "–",
        ],
      ],
    },
  },

  outcomes: {
    heading: "PEO,PO,PSO,CO",
    groups: [
      {
        heading: "Program Educational Objective (PEO's)",
        items: [
          "PEO1: Graduates will build successful professional careers in Artificial Intelligence and Machine Learning by applying strong technical knowledge, professional skills, and ethical practices in industry and society.",
          "PEO2: Graduates will effectively analyze and solve real-world problems using AIML techniques and modern tools, contributing to industrial growth and societal development.",
          "PEO3: Graduates will pursue higher education, research, or entrepreneurial ventures through continuous learning, innovation, and adaptation to emerging AIML technologies.",
        ],
      },
      cse.outcomes.groups[1], // Programme Outcome — identical to B.Tech CSE
      {
        heading: "Programme Specific Outcome",
        items: [
          "PSO1: Professional Skills: Demonstrate strong professional skills in applying Artificial Intelligence and Machine Learning concepts using modern tools and ethical practices.",
          "PSO2: Problem Solving Skills: Graduates will analyze real-world industrial and societal problems and develop effective AI-based solutions using appropriate Machine Learning techniques.",
          "PSO3: Successful Career and Entrepreneurship: Graduates will build successful careers or entrepreneurial ventures by engaging in innovation, research, and lifelong learning in emerging AIML technologies.",
        ],
      },
    ],
    cta: cse.outcomes.cta,
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      feeProgramme(0, "School of Computer Sciences & Engineering (UG)", "B. Tech CSE with specialisation in Artificial Intelligence and Machine Learning", [
        { label: "Semesters", value: "8" },
        { label: "Years", value: "4" },
        { label: "Mode", value: "Sem" },
      ]),
      feeProgramme(1, "School of Computer Sciences & Engineering (UG-Lateral Entry)", "B.Tech. Artificial Intelligence & Machine Learning", [
        { label: "Semesters", value: "6" },
        { label: "Years", value: "3" },
        { label: "Mode", value: "Sem" },
      ]),
    ],
    itemsHeading: "Note:",
    items: cse.fees.items,
  },

  labs: cse.labs,

  career: {
    heading: "Career Opportunities in Artificial Intelligence and Machine Learning",
    cards: [
      {
        title: "Data Scientist",
        description: "They focus on collecting, analysing and interpreting data for conclusions and observations, and developing successful solutions to market problems.",
      },
      {
        title: "Machine Learning Engineer",
        description: "Machine Learning Engineers offer applications, linguistic analysis, statistics, mathematics, and more. Engineers create and manage self-running applications that power machine learning projects.",
      },
      {
        title: "Research Scientist",
        description: "Researchers are engaged in detailed studies of machine learning and computer intelligence systems. Applicants must have a PhD or Master's degree in Mathematics or Computer Science.",
      },
      {
        title: "Business Intelligence Developer",
        description: "In addition to AI, the market skills of business intelligence developers should also be considered.Identify different market patterns by analysing large datasets",
      },
    ],
  },

  // "generic" layout so the PDF link shows above the table (the standard board layout has no link slot).
  board: {
    type: "generic",
    title: "Board of Studies",
    icon: Landmark,
    heading: "Board of Studies",
    links: [{ label: "Board of Studies Committee (Academic Year 2024-25 to 2026-27)", url: boardOfStudies }],
    table: {
      columns: ["Sr No", "Name", "Designation"],
      rows: [
        ["1", "Dr Pawan R Bhaladhare", "BoS Chairperson, and Associate Dean, School of Computer Sciences and Engineering, Sandip University Nashik"],
        ["2", "Dr. Vaibhav Narawade", "BoS Member (External-Academic Expert), and Professor, Dr D Y Patil’s Ramrao Adik Institute of Technology, Nerul- Mumbai"],
        ["3", "Mr. Ashok Pomnar", "BoS Member (External-Industry Expert), and Assistant CTO & Head Cloud Services at ESDS Software Solutions Pvt Ltd, Nashik"],
        ["4", "Dr Umesh Pawar", "BoS Member, and Head, Department of Computer Science and Engineering, Sandip University Nashik"],
        ["5", "Dr Sudhir Kumar Meesala", "BoS Member, and Professor, School of Computer Sciences and Engineering, Sandip University, Nashik"],
        ["6", "Dr Omkar Pattnaik", "BoS Member, and Associate Professor, School of Computer Sciences and Engineering, Sandip University, Nashik"],
        ["7", "Dr Anand Singh Rajawat", "BoS Member, and Professor, School of Computer Sciences and Engineering, Sandip University, Nashik"],
        ["8", "Dr Prajakta Shirke", "BoS Member, and Assistant Professor, School of Computer Sciences and Engineering, Sandip University, Nashik"],
      ],
    },
  },

  mou: cse.mou,
  paqic: cse.paqic,
};
