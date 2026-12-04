// Content for /schools/computer-science/computer-science-engineering-full-stack-development-testing-ai-ml  (Full Stack Development & Testing with AI & ML)
// Migrated from https://www.sandipuniversity.edu.in/computer-science/ (scraped content.txt for this programme).
//
// Assets: shared SOCSE labs in src/assets/images/programs/computer-science/labs/ and shared
// PDFs in src/assets/pdfs/programs/computer-science/.
// Source gaps: no hero banner or tagline, no semester syllabus PDFs, no PEO/PO/PSO text (only a course-outcomes PDF link), and no
// Board of Studies data on the scraped page, so those sections are omitted.
// The source's career heading was copied from the Robotics Process Automation page, so no career intro body is used.
// The achievement table (FE/SE/TE-CTIS toppers) is repeated verbatim on every SOCSE specialisation page.

import { photosFrom } from "./assetHelpers.js";
import coPdf from "../../../../assets/pdfs/programs/computer-science/co-po-pso-ug.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/computer-science/labs/*.jpg", { eager: true, import: "default" }),
  "SOCSE Laboratory",
);

export default {
  overview: {
    body: "Modern digital companies are looking for all-rounders who can build an entire application from start to finish. Sandip University offers the best Full Stack Developer course after 12th. This course combines AI and ML to help students become skilled developers with the skills needed to create futuristic applications. Sandip University’s curriculum is recommended by industry leaders. You will build skills in our specialised labs and work on projects with real industry challenges. Our goal is to give you hands-on experience. You will learn software testing and the use of AI to automate the testing process to make it faster and more accurate. Sandip University offers 100% placement assistance to help you land your dream job. You will be eligible for various roles in top tech companies like Amazon, Google, and TCS. If you want a career that is exciting, creative, and filled with opportunities, this specialised B.Tech program is your gateway to a bright future in the global tech industry.",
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
      { title: "Full Stack Developer", description: "Full stack developers are professionals who develop apps and websites from scratch by expertly handling the front-end visuals and back-end coding." },
      { title: "AI Application Developer", description: "AI application developers create smart software that helps AI recognise faces, speech, and help people by providing personalised recommendations." },
      { title: "Machine Learning Engineer", description: "Machine learning engineers are responsible for designing algorithms and applications that work and do not need constant human programming." },
      { title: "Back-end Developer", description: "Back-end developers are professionals who are tasked with managing servers, databases, and network systems efficiently to help apps run smoothly without any glitches." },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
