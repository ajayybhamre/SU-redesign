// Content for /schools/science/msc-organic-chemistry  (M.Sc. (Organic Chemistry))
// Migrated from https://www.sandipuniversity.edu.in/science/msc-organic-chemistry.php (scraped content.txt:
//   msc-organic-chemistry).
//
// Assets: lab photos in src/assets/images/programs/science/labs/chemistry/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/msc-organic-chemistry/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf; report PDFs in
//   src/assets/pdfs/programs/msc-organic-chemistry/.
// Source gaps: no hero image or tagline; no Board of Studies data (placeholder). Notes: PEO/PO/PSO text is identical
//   to M.Sc. Analytical Chemistry (and PSOs describe organic chemistry/NMR); career cards are organic-specific.

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/msc-organic-chemistry/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";
import mscChemistryAchievements2022 from "../../../../assets/pdfs/programs/msc-organic-chemistry/msc-chemistry-achievements-2022.pdf";
import aReportNInternshipAtIitBombayAndOtherIndustries from "../../../../assets/pdfs/programs/msc-organic-chemistry/a-report-n-internship-at-iit-bombay-and-other-industries.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/chemistry/*.jpg", { eager: true, import: "default" }),
  "Chemistry Lab",
);

export default {
  overview: {
    body: "The Sandip University Graduate MSc Organic Chemistry Program focuses on the study of various constituents of various organic compounds, including their organic properties, structures, and reactions. Organic chemistry is used in a wide variety of industries, from pharmaceuticals to electronics, and is also used in machine parts. Sandip University is one of the best Universities in India for MSc in Organic Chemistry. The program spans two years and is divided into four semesters. Each semester comprises a complex combination of academic knowledge and practical skills gained through intensive laboratory work. Students will acquire an in-depth and thorough knowledge of organic chemistry as well as practical skills useful for employment in industry. Upon completion of this program, students can pursue a PhD in Organic Chemistry or seek rewarding employment opportunities in a variety of industries.",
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
      PG: {
        facts: [
          { label: "Duration", value: "2 Years / 4 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹42,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹49,000 / year" },
        ],
        eligibility: "Graduation from respective stream or equivalent course with minimum 50% marks for open and 45% marks for reserved category students",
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
    items: [
      "M.Sc. Chemistry Achievements 2022",
      "A report on Internship at Indian Institute of Technology (IIT), Powai, Mumbai",
    ],
  },

  reports: {
    title: "Reports",
    links: [
      { label: "M.Sc. Chemistry Achievements 2022", url: mscChemistryAchievements2022 },
      { label: "A report on Internship at Indian Institute of Technology (IIT), Powai, Mumbai", url: aReportNInternshipAtIitBombayAndOtherIndustries },
    ],
  },

  career: {
    cards: [
      { title: "Research Chemist", description: "Research chemists study compounds and use that research to develop and improve processes and products, from new drugs and medical procedures to products such as cosmetics, electronics, and food and beverages" },
      { title: "Chemistry Project Assistant", description: "Project assistants perform administrative tasks as directed by the project manager and ensure smooth communication between all stakeholders. They often involve all phases of a project, resulting in a wide range of tasks." },
      { title: "Quality Control Chemist", description: "A quality control chemist prepares and tests samples from all stages of the manufacturing process to ensure product quality meets standards, prepares documentation to report test results, and is responsible for handling hazardous materials" },
      { title: "Toxicologist", description: "Toxicologists use analytical and scientific methods to identify toxins, such as chemicals, biological agents and radiation, and evaluate their potential risks and harmful effects." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
