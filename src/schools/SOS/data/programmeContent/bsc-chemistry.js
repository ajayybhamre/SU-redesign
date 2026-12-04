// Content for /schools/science/bsc-chemistry  (B.Sc. (Chemistry))
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-in-chemistry.php (scraped content.txt: bsc-chemistry).
//
// Assets: lab photos in src/assets/images/programs/science/labs/chemistry/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/bsc-chemistry/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no achievements (placeholder); no Board of Studies data (placeholder).
//   Notes: Source fee table is headed SCHOOL OF SCIENCE (PG) although the programme is UG; keyed UG here.

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/bsc-chemistry/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/chemistry/*.jpg", { eager: true, import: "default" }),
  "Chemistry Lab",
);

export default {
  overview: {
    body: "B.Sc. in Chemistry is an advanced undergraduate degree program spread across three years and further divided into six semesters. This is one of the best B.Sc. in Chemistry degrees in Nashik, as its course curriculum is designed to provide students with detailed academic knowledge about the various aspects of chemistry such as organic and inorganic chemistry. The program is also structured to provide students with a wealth of practical knowledge and skills in the field of chemistry. Students are trained in high-tech labs designed to complement each student’s academic knowledge with practical applications in the field. This helps students become well-versed in the practical applications of chemistry in the real world. As one of the best B.Sc. in Chemistry colleges in Nashik, Sandip University focuses on providing students with a balanced education regarding the practical applications of chemistry. This program can help students build the right foundation in the study of chemistry, and they can later opt for higher education in this or any other related field. Sandip University’s campus is designed to equip each student with the knowledge and skills necessary to become a competent and employable professional in the science of chemistry.",
  },

  syllabus: {
    links: [
      { label: "Curriculum", url: courseStructure },
    ],
  },

  outcomes: {
    groups: [
      {
        heading: "Programme Educational Objectives (PEOs)",
        items: [
          "PEO1: To provide students the scientific skills and chemical knowledge essential for success.",
          "PEO2: To train students in proper laboratory and safety techniques.",
          "PEO3: To equip students with effective scientific communication skills.",
          "PEO4: To encourage the pursuit of lifelong learning.",
          "PEO5: To foster a commitment to ethical and social responsibilities.",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Demonstrate and apply the fundamental knowledge of the basic principles in various fields of Chemistry",
          "PO2: Apply advanced concepts of physical organic, inorganic and analytical chemistry to solve complex problems to improve human life.",
          "PO3: Design experiments, analyze, synthesize and interpret data to provide solutions to different industrial problems by working in the pure, inter and multi-disciplinary areas of chemical sciences.",
          "PO4: Carry out independent research / investigation to solve practical problems",
          "PO5: Create awareness and sense of responsibility towards environment and apply knowledge to solve the issues related to Environmental pollution",
          "PO6: Apply various aspects of chemistry in natural products isolations, synthesis and characterization etc.",
          "PO7: Explore jobs related to teaching and research",
          "PO8: Design a synthetic route and able to carry out synthesis of important compounds.",
          "PO9: Explore to interdisciplinary and multidisciplinary areas of chemical sciences and their applications",
          "PO10: Use of both classical and modern tools (e.g., instrumentation, techniques, software) for analysis of chemical systems.",
          "PO11: Communicate scientific information in a clear and concise manner both orally and in Writing.",
          "PO12: Enhance the scientific temper so as to develop a research culture and implementation of the policies to tackle the burning issues at global and local level.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: Explain the mechanistic approach of various organic reactions.",
          "PSO2: Apply the concept of advance studies for the understanding of principles, proposing mechanism, problem solving, identification of chemical species.",
          "PSO3: Arriving to logical conclusion by developing skills in synthesis and characterization of specific organic compounds using documented laboratory procedures.",
          "PSO4: Adopt a self-learning approach to figure out the setup of industrial operations in order to promote entrepreneurship.",
          "PSO5: Interpret NMR, MS, IR Spectra for structural elucidation.",
        ],
      },
    ],
    cta: {
      label: "Download Course Outcomes (COs)",
      url: courseOutcomes,
    },
  },

  fees: {
    tables: {
      UG: {
        facts: [
          { label: "Duration", value: "3 Years / 6 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹23,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹30,000 / year" },
        ],
        eligibility: "10 + 2 with Chemistry as compulsory subject and 40 % & 45% aggregate percentage for reserved category and general category respectively",
      },
    },
    notes: [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 deposit (at the time of admission only, refundable; minimum 4 occupancy).",
      "Transportation Fees as applicable, based on route and pick-up point.",
      "Uniform Cost ₹6,000/-.",
    ],
  },

  labs: {
    images: labPhotos,
  },

  achievement: {
    body: "Achievement details will be updated soon.",
  },

  career: {
    cards: [
      { title: "Biomedical Chemist", description: "A biomedical chemist performs scientific research and applies the principles of chemistry to research human diseases, find their origins, and come up with ways in which these diseases can be treated." },
      { title: "Forensic Chemist", description: "Forensic chemists are professionals who analyse and examine evidence submitted to them from a scene of crime, and provide conclusive results that can help solve a crime and drive justice." },
      { title: "Lab Chemist", description: "Lab chemists work in advanced labs where they conduct necessary experiments so as to analyse substances, develop new chemical compounds, and improve any existing chemical products." },
      { title: "Chemical Associate", description: "A chemical associate works with senior chemists in high-tech labs where they conduct chemical tests, analyse different materials, and conduct relevant research when supervised by senior chemists." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
