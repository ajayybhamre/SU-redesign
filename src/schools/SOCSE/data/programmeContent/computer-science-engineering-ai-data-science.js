// Content for /schools/computer-science/computer-science-engineering-ai-data-science  (AI and Data Science)
// Migrated from https://www.sandipuniversity.edu.in/computer-science/ (scraped content.txt for this programme).
//
// Assets: shared SOCSE labs in src/assets/images/programs/computer-science/labs/ and shared
// PDFs in src/assets/pdfs/programs/computer-science/.
// Source gaps: no hero banner or tagline, no semester syllabus PDFs, no PEO/PO/PSO text (only a course-outcomes PDF link), and no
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
    body: "In today’s tech driven world, artificial intelligence is playing a significant role. Sandip University’s B.Tech in AI and Data Science (AI/DS) degree program will turn you into a tech expert. We focus on learning by doing so you are ready for a high-paying job the moment you graduate. Sandip University is one of the best B.Tech AI and Data Science colleges in Nashik. We believe that learning should be fun and practical. We provide hands-on training that prepares you for a career in the real world. Our 300+ acre lush green campus provides the perfect environment for learning. It is complete with high-speed Wi-Fi and modern computer labs. We have global partnerships with tech leaders like Zensar Technologies, IBM, and Infosys so that our curriculum matches what companies are looking for today. At Sandip University, you are not just a student, you are a future innovator. Student clubs, sports facilities, and high-tech classrooms provide students with a balanced life that helps you grow personally and professionally. We welcome you to join us and start building the technology of tomorrow!",
  },

  syllabus: {
    body: "Syllabus will be published soon.",
    links: [{ label: "Syllabus", url: "#" }],
  },

  outcomes: {
    cta: { label: "Download Course Outcomes (COs)", url: coPdf },
  },

  fees: {
    tables: {
      UG: {
        facts: [
          { label: "Duration", value: "4 Years / 8 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹2,50,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹2,60,000 / year" },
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
      { title: "AI Engineer", description: "AI engineers are tasked with developing intelligent software and systems that replicate human behaviour. They create finished products like chatbots or AI assistants." },
      { title: "Data Scientist", description: "Data scientists are professionals who analyse massive amounts of data to find patterns and trends that can help businesses make informed decisions to boost business and drive profits." },
      { title: "Big Data Architect", description: "Big data architects are responsible for designing and maintaining the infrastructure needed to move and store huge amounts of data that is later analysed by data scientists." },
      { title: "Machine Learning Engineer", description: "Machine learning engineers work in tandem with data scientists by creating working systems that do not need explicit programming based on prototypes provided by data scientists after data analysis." },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
