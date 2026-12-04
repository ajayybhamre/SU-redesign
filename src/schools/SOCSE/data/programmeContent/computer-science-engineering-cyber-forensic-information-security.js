// Content for /schools/computer-science/computer-science-engineering-cyber-forensic-information-security  (Cyber Forensic & Information Security)
// Migrated from https://www.sandipuniversity.edu.in/computer-science/ (scraped content.txt for this programme).
//
// Assets: shared SOCSE labs in src/assets/images/programs/computer-science/labs/ and shared
// PDFs in src/assets/pdfs/programs/computer-science/.
// Source gaps: no hero banner or tagline, no semester syllabus PDFs, and no
// Board of Studies data on the scraped page, so those sections are omitted.
// The achievement table (FE/SE/TE-CTIS toppers) is repeated verbatim on every SOCSE specialisation page.

import { photosFrom } from "./assetHelpers.js";
import coPdf from "../../../../assets/pdfs/programs/computer-science/co-po-pso-ug.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/computer-science/labs/*.jpg", { eager: true, import: "default" }),
  "SOCSE Laboratory",
);

export default {
  overview: {
    body: "Sandip University’s B.Tech Cyber Forensic and Information Security in Nashik is one of the leading undergraduate programs in computer science. This program is spread across four years and eight semesters. It teaches students how to protect computer systems, networks and data from cyberthreats. Students learn about the core foundations of computer science and master skills like digital crime investigation, ethical hacking and data encryption. The curriculum is designed in collaboration with top industry experts who are leading the industry in computer engineering. Students gain hands-on experience in high-tech computer labs, using industry-standard tools to simulate realistic cyber threats and build robust defence systems at Sandip University. Faculty with qualifications from IITs and NITs will guide students when pursuing this program. Sandip University’s 300+ acre campus gives students opportunities to build technical and soft skills. Students gain industry exposure through workshops, seminars, webinars, guest lectures and compulsory internships. This industry exposure prepares students for a thriving career in cyber forensics and information security. Students at Sandip University gain 100% placement assistance through the Training and Placement Cell. Annual campus placement drives are conducted where over 200 top global industry leaders recruit top talent into their workforce. Graduates enter an industry with an urgent, global demand for cybersecurity professionals through Sandip University.",
  },

  syllabus: {
    body: "Syllabus will be published soon.",
    links: [{ label: "Syllabus", url: "#" }],
  },

  outcomes: {
    cta: { label: "Download Course Outcomes (COs)", url: coPdf },
    groups: [
      { heading: "Programme Educational Objectives (PEOs)", items: [
    "PEO1: Graduate will have a strong foundation in mathematics, sciences and computer engineering to analyze and solve engineering problems to meet the needs of industry and society.",
    "PEO2: Graduate will have an attitude for life-long learning in research and development by pursuing higher studies.",
    "PEO3: Graduates will have the ability to adapt, contribute and innovate new technologies and systems in the key domains of Computer Science and Engineering."
  ] },
      { heading: "Programme Outcomes (POs)", items: [
    "PO1 – Engineering Knowledge: An ability to apply knowledge of computing and mathematics appropriate to the discipline.",
    "PO2 – Problem Analysis: An ability to analyze a problem, interprets data, and defines the computing system requirements which would be appropriate to the solution.",
    "PO3 – Design/ development of solutions: An ability to design, implement, and evaluate a computer-based system, process, component, or program to meet desired needs.",
    "PO4 – Conduct investigations of complex problems: An ability to apply creativity in the design of systems which would help to investigate the complex problem and provide software solution.",
    "PO5 – Modern tool usage: An ability to use the computing techniques, skills, and modern system tools necessary for practice as a CSE professional.",
    "PO6 – The engineer and society: An ability to analyses the local and global impact of computing on individuals, organizations, and society.",
    "PO7 – Environment and sustainability: An ability to develop and use the software systems within realistic constraints environmental, health and safety, manufacturability, and sustainability considerations.",
    "PO8 – Ethics: An ability in an understanding of professional, ethical, legal, security and social issues and responsibilities.",
    "PO9 – Individual and team work: An ability to function effectively on teams and individually to accomplish a common goal.",
    "PO10 – Communication: An ability to communicate effectively with a range of audiences by written and oral.",
    "PO11 – Project management and finance: Ability to plan, organize and follow best practices and standards so that the project is completed as successfully by meeting performance, quality at CMM level, budget and time.",
    "PO12 – Lifelong learning: An ability to engage in Lifelong learning and continuing professional development."
  ] },
      { heading: "Programme Specific Outcomes (PSOs)", items: [
    "PSO1 – Professional Skills: An ability to analyze, design, develop and test software projects as per user requirements.",
    "PSO2 – Problem-Solving Skills: The ability to apply standard practices and strategies to deliver a quality product for business success.",
    "PSO3 – Successful Career and Entrepreneurship: The ability to use modern computer languages/tools, and platforms in creating innovative career paths to be an entrepreneur, and a zest for higher studies."
  ] },
    ],
  },

  fees: {
    tables: {
      UG: {
        facts: [
          { label: "Duration", value: "4 Years / 8 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹2,75,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹2,85,000 / year" },
        ],
        eligibility:
          "Passed 10+2 or equivalent course in any discipline from recognised Board / Council / University with minimum 45% marks for general (open) category and 40% marks for reserved category.",
      },
    },
    notes: [
    "Admission Form and Prospectus ₹1,000/- (one time).",
    "Caution Money ₹1,000/-.",
    "Hostel Fees ₹1,10,000/- per annum + ₹5,000 deposit (at the time of admission only, refundable; minimum 4 occupancy).",
    "Transportation Fees as applicable, based on route and pick-up point.",
    "Uniform Cost ₹6,000/-."
  ],
  },

  labs: {
    images: labPhotos,
  },

  achievement: {
    table: {
      columns: ["Sr. No", "Specialisation", "Name of Student", "CGPA"],
      rows: [
    [
      "1",
      "FE-CTIS",
      "Sandeep Maru",
      "8.7"
    ],
    [
      "1",
      "FE-CTIS",
      "Anjali Prasad",
      "8.6"
    ],
    [
      "1",
      "FE-CTIS",
      "Jayesh Kalamkar",
      "8.5"
    ],
    [
      "2",
      "SE-CTIS",
      "Avani Soni",
      "9.1"
    ],
    [
      "2",
      "SE-CTIS",
      "Sudhir Dubey",
      "8.95"
    ],
    [
      "2",
      "SE-CTIS",
      "Aniket Paul",
      "8.95"
    ],
    [
      "2",
      "SE-CTIS",
      "Akshay Patil",
      "8.4"
    ],
    [
      "3",
      "TE-CTIS",
      "Tejaswini Marathe",
      "8.9"
    ],
    [
      "3",
      "TE-CTIS",
      "Pooja Dhake",
      "8.81"
    ],
    [
      "3",
      "TE-CTIS",
      "Sakshi Gavali",
      "8.78"
    ]
  ],
    },
  },

  career: {
    cards: [
      { title: "Cyber Forensic Investigator", description: "Cyber forensic investigators are digital detectives who investigate cybercrimes by analysing digital evidence from computers, smartphones, and hard drives." },
      { title: "Ethical Hacker", description: "Ethical hackers are recruited by companies to hack into their own network to identify and secure any lapse of security that a malicious hacker can take advantage of." },
      { title: "Information Security Analyst", description: "Information security analysts are professionals who monitor a company’s digital assets by installing firewalls and setting up data encryption protocols." },
      { title: "Information Security Architect", description: "An information security architect is tasked with designing and building a company’s computer networks and software systems to protect them from cyberthreats." },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
