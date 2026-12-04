// Content for /schools/science/msc-life-science  (M.Sc. (Life Science))
// Migrated from https://www.sandipuniversity.edu.in/science/msc-life-science.php (scraped content.txt:
//   msc-life-science).
//
// Assets: lab photos in src/assets/images/programs/science/labs/general/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/msc-life-science/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no achievements (placeholder); no Board of Studies data (placeholder).
//   Notes: PO text is life-science specific (real).

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/msc-life-science/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/general/*.jpg", { eager: true, import: "default" }),
  "Microbiology Lab",
);

export default {
  overview: {
    body: "Sandip University offers a two-year, four-semester Master of Science in Life Sciences course. This program concentrates on research on microorganisms such as viruses, fungi, and various algae, as well as plant, animal, and human life processes. Students learn about different life processes at different levels of organisms, from molecules and cells to advanced life processes such as digestion and reproduction. The Master of Science in Life Sciences from Sandip University offers students biochemistry, cellular and molecular biology, genetic and molecular evolution, biophysics, plant diversity, plant developmental biology, animal diversity, animal developmental biology, It teaches biostatistics, immunology, horticulture, floriculture, landscaping, and animals. Phylogenetic and molecular taxonomy, animal behavior, nematode diversity, plant interactions, nematode management, and many other topics.",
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
          "PEO1: To provide students the scientific skills and knowledge essential for success.",
          "PEO2: To train students in proper laboratory and Research techniques following all safety norms.",
          "PEO3: To equip students with effective scientific communication skills.",
          "PEO4: To encourage the pursuit of lifelong learning",
          "PEO5: To foster a commitment to ethical and social responsibilities",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Master of Science knowledge: Apply the knowledge of Botany, biotechnology, microbiology, biochemistry fundamentals, and bioinformatics to the solution of complex biological problems.",
          "PO2: Problem analysis: Identify, formulate, review research literature, and analyze complex biological problems reaching substantiated conclusions using various principles of biotechnology, bioinformatics, microbiology, biochemistry, cell and molecular biology sciences.",
          "PO3: Design/development of solutions: Design solutions for complex biological problems and design protocols or processes that meet the specified needs with appropriate consideration for public health and safety, conservation of biodiversity, better understanding of the microorganisms, and using bioinformatics tools for finding solutions of various crippling human/plant diseases with ethical, societal, and environmental considerations",
          "PO4: Conduct investigations of complex problems: Use the various protocols developed through extensive research-based knowledge and methods including design of experiments, analysis and interpretation of data, and provide valid and reproducible conclusions.",
          "PO5: Modern Molecular Biology and Bioinformatics tools usage: Develop new technologies, protocols, and resources, using modern molecular biology, biotechnology, and bioinformatics tools and apply them to solve complex human health problems, plant stress tolerance and conserve floral biodiversity of the Sahyadri region focusing on medicinally important plants with an understanding of the limitations of this region.",
          "PO6: Post Graduate Student and Society: Apply the classic and modern biological theoretical and practical knowledge gained to address societal, health, microbial, and plant biodiversity studies, safety, ethical, and cultural issues, and the consequent responsibilities relevant to the professional upgradation of the student and society as a whole.",
          "PO7: Environment and sustainability: The professional PG students will have a better understanding of societal and environmental concerns, and demonstrate their knowledge, and need for sustainable development.",
          "PO8: Ethics: Apply ethical principles established by different government agencies and commit to research ethics, responsibilities, and norms to undertake their current and future research and development.",
          "PO9: Individual and team work: Be an independent thinker and researcher effectively as an individual, and as a member or leader of different teams, and in multidisciplinary research Institutions and Universities.",
          "PO10: Communication: Communicate effectively on complex research activities with the scientific community and with society at large, as a scientist or a teacher, be well versed with scientific writing and write effective reports and design research projects, make effective presentations, and be able to defend it efficiently.",
          "PO11: Project management and finance: Write good research and development projects relevant to the needs of society and the environment and attract extramural funds for himself and his team in the Institute or University from various funding agencies and manage R&D projects effectively.",
          "PO12: Life-long learning: Apply the discipline, ethics, and knowledge obtained to engage in independent and life-long learning in their respective fields of interest wherever they go for further higher studies or jobs.",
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
          { label: "Academic Fees", value: "₹28,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹35,000 / year" },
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
    body: "Achievement details will be updated soon.",
  },

  career: {
    cards: [
      { title: "Food Scientist", description: "A food scientist's role is to research, develop and test various ingredients and foods to ensure they are safe for human consumption." },
      { title: "Product Manager", description: "A product manager is someone who identifies customer needs and the larger business goals that a product or feature will achieve, articulates what product success looks like, and assembles a team to realize that vision." },
      { title: "Nutritionist", description: "Nutritionists are responsible for scientifically assessing people's needs and determining the most appropriate dietary plans." },
      { title: "Project Manager", description: "Project managers plan and designate project resources, prepare budgets, monitor progress, and keep stakeholders informed throughout the journey." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
