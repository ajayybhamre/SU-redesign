// Content for /schools/science/msc-microbiology  (M.Sc. (Microbiology))
// Migrated from https://www.sandipuniversity.edu.in/science/msc-microbiology.php (scraped content.txt:
//   msc-microbiology).
//
// Assets: lab photos in src/assets/images/programs/science/labs/general/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/msc-microbiology/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no achievements (placeholder); no Board of Studies data (placeholder).
//   Notes: Career cards (Food Scientist, Product Manager, Nutritionist, Project Manager) are identical to M.Sc. Life
//   Science.

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/msc-microbiology/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/general/*.jpg", { eager: true, import: "default" }),
  "Microbiology Lab",
);

export default {
  overview: {
    body: "Microbiology-based research models continue to provide solutions to a variety of fundamental and forensic questions in the fields of metabolic factors, genetics, cell formation, and microbiology. This has expanded the awareness and reach of microbiologists in most areas of applied science. Microorganisms are responsible for breaking down oils in oil spills, pesticides, and herbicides to generate energy within the body. In addition to this importance, microbes also play an important role in identifying the genetics, species, and cultures of organisms. Sandip University offers a two-year full-time Master's degree in Microbiology divided into four semesters. Each semester lasts six months, followed by semester tests. Microbiology as a graduate science major has emerged as an important branch of life sciences, involving the detailed study of microbes and the molecular biology structure of organisms for research purposes. Microbiologists study these organisms using microscopes and other advanced techniques. Various tools used in research help scientists study and understand the evolutionary stages of microorganisms and their habitats. Cultivation is the process that describes the growth of microorganisms.",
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
          "PEO1: Students will apply their knowledge of microbiology to identify, analyze, and solve complex problems in the field, whether in research, clinical, or industrial settings.",
          "PEO2: Students will actively participate in and contribute to the advancement of microbiological science through research, innovation, and the dissemination of knowledge and effectively utilize emerging technologies, tools, and methodologies in microbiological research and practice",
          "PEO3: Students will uphold the highest ethical standards in microbiological research, practice, and decision-making, and will contribute positively to their professional communities and will also engage in interdisciplinary collaboration.",
          "PEO4: Students will exhibit global and cultural awareness, recognizing the impact of microbiology on diverse populations and ecosystems, and respecting cultural diversity in their professional interactions.",
          "PEO5: Students will be able contribute to public health and safety by applying microbiological knowledge to prevent and control infectious diseases, food safety issues, and environmental challenges.",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: To provide students with a comprehensive understanding of microbiology, including the principles of microbiology, microbial diversity, and the role of microorganisms in various ecosystems.",
          "PO2: To develop practical laboratory skills, including aseptic techniques, microscopy, microbial culture, and molecular biology techniques, to enable students to conduct experiments and analyze microorganisms effectively.",
          "PO3: To teach students how to identify and classify microorganisms, including bacteria, viruses, fungi, and protozoa, using both classical and modern molecular methods.",
          "PO4: To explore the mechanisms of microbial pathogenesis, including the interaction between microorganisms and host organisms, leading to infectious diseases.",
          "PO5: To study the ecological roles of microorganisms in various environments, such as soil, water, and the human body, and how they contribute to ecosystem functions.",
          "PO6: To understand the practical applications of microbiology in fields like biotechnology, pharmaceuticals, agriculture, food production, and environmental science.",
          "PO7: To train students in research methods, experimental design, data analysis, and critical thinking to prepare them for careers in research or academia.",
          "PO8: To instill a strong sense of laboratory safety and ethical conduct in microbiological research and practice.",
          "PO9: To enhance students' ability to communicate scientific findings effectively through written reports, oral presentations, and scientific publications",
          "PO10: To encourage interdisciplinary thinking by connecting microbiology to other fields such as immunology, genetics, biochemistry, and environmental science.",
          "PO11: To keep students updated on the latest advancements and trends in microbiology, including emerging infectious diseases, biotechnological breakthroughs, and applications of genomics.",
          "PO12: To foster an awareness of the global impact of microbiology, including issues related to antimicrobial resistance, infectious disease outbreaks, and bioterrorism preparedness.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: Students should demonstrate a deep understanding of fundamental microbiological concepts, including microbial taxonomy, genetics, physiology, and ecology.",
          "PSO2: Students should be aware of the biotechnological applications of microbiology, such as genetic engineering, bioremediation, and fermentation processes.",
          "PSO3: Students should be proficient in a range of laboratory techniques used in microbiology, including aseptic techniques, microscopy, culturing and identifying microorganisms, and molecular biology techniques.",
          "PSO4: Students should be able to design and conduct experiments, analyze data, and draw conclusions in a scientific research context.",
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
          { label: "Academic Fees", value: "₹38,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹45,000 / year" },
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
