// Content for /schools/computer-science/computer-science-engineering-robotics-process-automation  (Robotics Process Automation)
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
    body: "The world is shifting towards automating repetitive tasks through robotics and that is where robotics process automation comes into the picture. Sandip University is the best option to study B.Tech Robotics Process Automation in Nashik. You will learn how to build software robots to help businesses work faster and smarter. This course is perfect for students who want to build a career in business technology and digital transformation. Our 300+ acre modern campus features modern labs and training facilities for engineers of tomorrow. The course curriculum is designed in collaboration with industry leaders to stay ahead of the competition. Students work on real-life projects with training from an expert faculty from top institutions like the IITs and NITs. Sandip University offers 100% placement assistance to ensure career success upon graduation. Our RPA graduates are in high demand as they are highly skilled and trained. We provide the platform and global connections to help you reach your goals. Join Sandip University to be a part of the digital workforce of the future!",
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
          { label: "Academic Fees", value: "₹2,25,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹2,35,000 / year" },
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
      { title: "RPA Developer", description: "RPA developers are tasked with automation workflows through designing, building, and enabling software bots." },
      { title: "Automation Architect", description: "Automation architects are tasked with designing the structure of an organisation’s automation systems by ensuring that all bots work in sync to boost business." },
      { title: "RPA Business Analyst", description: "RPA business analysts are the bridge between the business management team and the tech team to identify tasks that can be automated to streamline business operations." },
      { title: "RPA Support Engineer", description: "RPA support engineers are professionals who provide support after the bots are built and implemented to ensure that the bots are running smoothly by troubleshooting any problems." },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
