// Course-specific content for: /computer-science/btech-computer-science-engineering
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/cse (not /public).
// A link of "#" is shown as "Coming soon" until its file is available.
import syllabusSem3 from "../../../../assets/pdfs/cse/btech-sem-iii.pdf";
import syllabusSem5 from "../../../../assets/pdfs/cse/btech-sem-v.pdf";
import syllabusSem7 from "../../../../assets/pdfs/cse/cse-vii-semester-syllabus-non-nep-2026-27.pdf";
import coPoPso from "../../../../assets/pdfs/cse/socse-ug-co-po-pso.pdf";
import mouList from "../../../../assets/pdfs/cse/btech-moulist.pdf";
import paqic from "../../../../assets/pdfs/cse/paqic-24-25.pdf";
import fasDoc from "../../../../assets/pdfs/cse/fas-doc.pdf";
import lab1 from "../../../../assets/images/cse/labs/lab-1.jpg";
import lab2 from "../../../../assets/images/cse/labs/lab-2.jpg";
import lab3 from "../../../../assets/images/cse/labs/lab-3.jpg";
import lab4 from "../../../../assets/images/cse/labs/lab-4.jpg";
import lab5 from "../../../../assets/images/cse/labs/lab-5.jpg";
import lab6 from "../../../../assets/images/cse/labs/lab-6.jpg";
import lab7 from "../../../../assets/images/cse/labs/lab-7.jpg";
import lab8 from "../../../../assets/images/cse/labs/lab-8.jpg";

// Fee-eligibility reference tables (same AICTE tables the SOET pages use).
const FEE_TABLE_LINKS = [
  { text: "as per table 8.4", url: "/pdf/soet-fees/table-8-4.pdf" },
  { text: "Refer table 1.10 of Appendix-1", url: "/pdf/soet-fees/table-1-10.pdf" },
];

export default {
  overview: {
    heading: "B.Tech in Computer Science and Engineering",
    body: [
      "A B.Tech in Computer Science Engineering is still considered one of the most respected qualifications an individual can hold. Engineering continues to be the most preferred career option in higher education among students worldwide. Engineering is also a lucrative and highly paid profession. Median average salaries may vary by country organisation and overall work experience. However, in the long run, the potential growth and opportunities will increase with good rewards. Most major universities and colleges offer advanced engineering programs. Sandip University is known as one of the best computer science and engineering colleges not only in Nashik but throughout Maharashtra. Our B.Tech in Computer Science & Engineering degree program offers a variety of specialisations and gives you ample time to make an informed choice of specialisation. The curriculum is set by faculty and industry experts to ensure a unique and balanced combination of theoretical knowledge and practical skills. These factors make Sandip University a good place to pursue his Bachelor of Science in Computer Science Engineering in Nashik.",
    ],
  },

  visionMission: {
    title: "Vision & Mission",
    heading: "Vision & Mission",
    body: "Department of Computer Science and Engineering",
    groups: [
      {
        heading: "Vision",
        body: "To be a renowned computer science and engineering department for teaching - learning, research and innovation.",
      },
      {
        heading: "Mission",
        items: [
          "M1: To impart quality technical education.",
          "M2: To produce competent computer engineer with high ethics.",
          "M3: To apply knowledge and provide solutions to the society and industry.",
        ],
      },
    ],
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
          { label: "Syllabus (2023 Pattern)", url: syllabusSem7 },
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
          "PEO1: Graduate will have a strong foundation in mathematics, sciences and computer engineering to analyze and solve engineering problems to meet the needs of industry and society.",
          "PEO2: Graduate will have an attitude for life-long learning in research and development by pursuing higher studies.",
          "PEO3: Graduates will have the ability to adapt, contribute and innovate new technologies and systems in the key domains of Computer Science and Engineering.",
        ],
      },
      {
        heading: "Programme Outcome",
        items: [
          "PO1: Engineering Knowledge: An ability to apply knowledge of computing and mathematics appropriate to the discipline.",
          "PO2: Problem Analysis: An ability to analyze a problem, interprets data, and defines the computing system requirements which would be appropriate to the solution.",
          "PO3: Design/ development of solutions: An ability to design, implement, and evaluate a computer-based system, process, component, or program to meet desiredneeds.",
          "PO4: Conduct investigations of complex problems: An ability to apply creativity in the design of systems which would help to investigate the complex problem and provide software solution.",
          "PO5: Modern tool usage: An ability to use the computing techniques, skills, and modern system tools necessary for practice as a CSE professional.",
          "PO6: The engineer and society: An ability to analyses the local and global impact of computing on individuals, organizations, and society.",
          "PO7: Environment and sustainability: An ability to develop and use the software systems within realistic constraints environmental, health and safety, manufacturability, and sustainability considerations.",
          "PO8: Ethics: An ability in an understanding of professional, ethical, legal, security and social issues and responsibilities.",
          "PO9: Individual and team work: An ability to function effectively on teams and individually to accomplish a common goal.",
          "PO10: Communication: An ability to communicate effectively with a range of audiences by written and oral.",
          "PO11: Project management and finance: Ability to plan, organize and follow best practices and standards so that the project is completed as successfully by meeting performance, quality at CMM level, budget and time.",
          "PO12: Lifelong learning: An ability to engage in Lifelong learning and continuing professional development.",
        ],
      },
      {
        heading: "Programme Specific Outcome",
        items: [
          "PSO1: Professional Skills: An ability to analyze, design, develop and test software projects as per user requirements.",
          "PSO2: Problem-Solving Skills: The ability to apply standard practices and strategies to deliver a quality product for business success.",
          "PSO3: Successful Career and Entrepreneurship: The ability to use modern computer languages/tools, and platforms in creating innovative career paths to be an entrepreneur, and a zest for higher studies.",
        ],
      },
    ],
    cta: { label: "Download CO'S", url: coPoPso },
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        group: "School of Computer Sciences & Engineering (UG)",
        title: "B.Tech Computer Science & Engineering",
        facts: [
          { label: "Semesters", value: "8" },
          { label: "Years", value: "4" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs 1,70,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs 1,80,000/-" },
        linkWords: FEE_TABLE_LINKS,
        eligibility: [
          "Passed 10+2 examination with Physics/ Mathematics / Chemistry/ Computer Science/ Electronics/ Information Technology/ Biology/ Informatics Practices/ Biotechnology/ Technical Vocational subject/ Agriculture/ Engineering Graphics/ Business Studies/ Entrepreneurship as per table 8.4 Agriculture stream (for Agriculture Engineering) Obtained at least 45% marks (40% marks in case of candidates belonging to reserved category) in the above subjects taken together",
          "OR",
          "Passed min. 3 years Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) subject to vacancies in the First Year, in case the vacancies at lateral entry are exhausted. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing, etc., for the students coming from diverse backgrounds to prepare Level playing field and desired learning outcomes of the programme).",
        ],
      },
      {
        group: "School of Computer Sciences & Engineering (UG-Lateral Entry)",
        title: "B.Tech (Computer Science & Engineering)",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs 1,70,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs 1,80,000/-" },
        linkWords: FEE_TABLE_LINKS,
        eligibility: [
          "Passed Minimum Three years/Two years (Lateral Entry) Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) in Any branch of Engineering and Technology.",
          "OR",
          "Passed B.Sc. Degree from a recognised University as defined by UGC, with at least 45% marks (40% marks in case of candidates belonging to reserved category) and passed 10+2 examination with Mathematics as a subject.",
          "OR",
          "Passed D.Voc. Stream in the same or allied sector. (The Universities will offer suitable bridge courses such as Mathematics,Physics,Engineering drawing etc, for the students coming from diverse backgrounds to achieve desired learning outcomes of the programme) Refer table 1.10 of Appendix-1",
        ],
      },
    ],
    itemsHeading: "Note:",
    items: [
      "Admission Form and Prospectus Rs. 1000/- (One Time).",
      "Caution Money Rs. 1000/-",
      "Hostel Fees Rs. 1,10,000/- per annum + 5000 (Deposit Rs 5, 000 at the time of Admission only on refundable basis) Minimum 4 Occupancy",
      "Transportation Fees as applicable based on Route and Pick Up Point.",
      "Uniform Cost Rs. 6000/-",
    ],
  },

  labs: {
    heading: "Lab Facility",
    images: [lab1, lab2, lab3, lab4, lab5, lab6, lab7, lab8].map((image) => ({ alt: "SOCSE", image })),
  },

  career: {
    heading: "Career Opportunities in Computer Science and Engineering",
    cards: [
      {
        title: "Software Developer",
        description: "The Software Engineer role is one of the best post-computer engineering career options for those who love coding and programming.",
      },
      {
        title: "Data Analyst",
        description: "Data analysts need to be able to collect relevant data from various sources and present the results in a way that everyone involved in the project can understand.",
      },
      {
        title: "Database Administrator",
        description: "Database administrators are responsible for managing and ensuring proper functionality and access to databases.",
      },
      {
        title: "Data Scientist",
        description: "Data scientists are primarily focused on creating and deriving value from the insights of data analysts.",
      },
    ],
  },

  mou: {
    title: "MoU's",
    heading: "Mou's",
    links: [{ label: "Mou's", url: mouList }],
  },

  paqic: {
    title: "PAQIC A.Y 2024-25",
    heading: "PAQIC A.Y 2024-25",
    links: [{ label: "PAQIC A.Y 2024-25", url: paqic }],
  },

  fas: {
    title: "FAS Committee",
    heading: "FAS Committee",
    links: [{ label: "FAS Committee", url: fasDoc }],
  },
};
