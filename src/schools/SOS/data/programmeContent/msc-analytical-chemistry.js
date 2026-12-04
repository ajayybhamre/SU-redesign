// Content for /schools/science/msc-analytical-chemistry  (MSc Analytical Chemistry)
// Migrated from https://www.sandipuniversity.edu.in/science/msc-analytical-chemistry.php (scraped content.txt:
//   msc-analytical-chemistry).
//
// Assets: lab photos in src/assets/images/programs/science/labs/chemistry/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/msc-analytical-chemistry/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf; report PDFs in
//   src/assets/pdfs/programs/msc-analytical-chemistry/.
// Source gaps: no hero image or tagline; no Board of Studies data (placeholder). Notes: PEO/PO/PSO text is identical
//   to M.Sc. Organic Chemistry (PSOs mention organic reactions, copy-paste in source).

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/msc-analytical-chemistry/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";
import mscChemistryAchievements2022 from "../../../../assets/pdfs/programs/msc-analytical-chemistry/msc-chemistry-achievements-2022.pdf";
import aReportNInternshipAtIitBombayAndOtherIndustries from "../../../../assets/pdfs/programs/msc-analytical-chemistry/a-report-n-internship-at-iit-bombay-and-other-industries.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/chemistry/*.jpg", { eager: true, import: "default" }),
  "Chemistry Lab",
);

export default {
  overview: {
    body: "Sandip University offers a two-year M.Sc analytical chemistry program over four semesters. This program focuses on the study of various natural and man-made chemical constituents, isolating, identifying and quantifying these constituents. Skilled and well-educated analytical chemists are in high demand across a variety of industries. To this end, Sandip University focuses on providing students with well-equipped laboratories that enable future-oriented education in accordance with industry standards. Students are required to acquire complex knowledge related to basic analytical techniques, data interpretation, and application of analytical skills to specific problems. Sandip University is one of the best analytical chemistry MSc universities in India. Because the curriculum is designed to provide students with industry-relevant knowledge and skills. Students are trained through a comprehensive curriculum that combines academic knowledge with hands-on practical skills. Upon completion of this program, students can earn a PhD in Analytical Chemistry or seek employment in public or private companies.",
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
      { title: "Analytical Chemist", description: "Analytical chemists may perform basic laboratory research, perform process and product development, design instruments used in analytical analyses, teach, or work in marketing and law." },
      { title: "Quality Control Analyst", description: "Quality analysts evaluate products, systems, and software to ensure that they are error-free and meet the organization's quality standards." },
      { title: "Senior Process Analyst Scientist", description: "Senior Process Analysts are responsible for providing process analysis services to their organization's business partners." },
      { title: "R&D Scientist", description: "Research and development scientists are involved in the planning and implementation of scientific projects. Depending on the field, for example, you can develop recipes for new ingredients, conduct tests, or prove a theory in practice." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
