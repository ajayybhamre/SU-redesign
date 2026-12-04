// Content for /schools/computer-science/computer-science-engineering-virtual-augmented-reality  (Virtual & Augmented Reality)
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
    body: "Virtual and augmented reality is an exceptional and futuristic industry based in the digital world. Sandip University is the best VR and AR engineering college in Maharashtra that offers this specialisation with the B.Tech CSE program. This course is perfect for students who want to build immersive digital worlds. Students learn how to create interactive 3D experiences. These interactive structures can be used for gaming, professional training, or digital shopping. Sandip University’s 300+ acre campus is home to modern labs where you get hands-on experience with VR headsets, motion sensors, and 3D modelling software. We have partnered with top IT companies to ensure that our students are learning the same tools used by professional developers. Students learn how to code in widely used computer languages. Students also learn the artistic side of technology. They learn how to design 3D characters and realistic digital environments. Sandip University offers 100% placement assistance to help graduates find their place in the evolving tech world. We provide the perfect platform for you to launch a global career as your skills will be useful in many different industries. If you love technology and have a big imagination this is the perfect course to help you build the future.",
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
      { title: "AR/VR Content Developer", description: "These professionals are tasked with developing digital and interactive worlds that can be experienced by people through mobiles or other devices." },
      { title: "Game Developer", description: "Game developers are employed by top game development companies to design immersive 3D games for platforms like Xbox, PlayStation, or mobile." },
      { title: "Simulation Developer", description: "Simulation developers are responsible for building virtual training programs that work as simulations for professionals like doctors, pilots, or engineers to develop their skills." },
      { title: "AR/VR Maintenance Support Engineer", description: "These maintenance support engineers are responsible for providing maintenance support to make sure that all virtual systems and hardware are running smoothly." },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
