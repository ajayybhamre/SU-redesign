// Content for /schools/science/bsc-wine-technology  (B.Sc. Wine Technology)
// Migrated from https://www.sandipuniversity.edu.in/science/wine-technology.php (scraped content.txt:
//   bsc-wine-technology).
//
// Assets: lab photos in src/assets/images/programs/science/labs/general/ (shared set).
// Source gaps: no hero image or tagline; no syllabus PDF (placeholder); no CO PDF; no PEO/PO/PSO text (placeholder
//   outcomes); no achievements (placeholder); no Board of Studies data (placeholder). Notes: Source has no
//   achievements, outcomes or syllabus PDF; no CO PDF.

import { photosFrom } from "./assetHelpers.js";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/general/*.jpg", { eager: true, import: "default" }),
  "Microbiology Lab",
);

export default {
  overview: {
    body: "Sandip University’s B.Sc. in Wine Technology program is a dynamic industry-led undergraduate degree program spanning three years and six semesters. This program aims to provide students with a comprehensive understanding of the process, principles, science, and artistic vision behind winemaking. The wine industry is thriving with ample opportunities for skilled professionals due to the increased scope of wine technology in India. As one of the best wine technology colleges in Maharashtra, Sandip University’s B.Sc. Wine Technology program focuses on topics like vineyard management, sensory evaluation, wine laws and marketing, wine utilities, grape harvesting, aging, and bottling, to name a few. Students are trained in high-tech labs with easy access to industry-led skill-building opportunities. As Nashik is the wine capital of India, students at Sandip University gain the added advantage of developing their knowledge and skills in the heart of India’s wine industry. Additionally, students gain an exceptional academic experience in Sandip University’s 300+ acre eco-friendly campus enhanced with world class amenities and infrastructure. Pursue one of the top winemaking courses in Nashik at Sandip University!",
  },

  syllabus: {
    body: "Syllabus will be published soon.",
    links: [
      { label: "Syllabus", url: "#" },
    ],
  },

  outcomes: {
    body: "Programme outcomes will be updated soon.",
    cta: {
      label: "Download Course Outcomes (COs)",
      url: "#",
    },
  },

  fees: {
    tables: {
      UG: {
        facts: [
          { label: "Duration", value: "3 Years / 6 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹73,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹80,000 / year" },
        ],
        eligibility: "Passed 10+2 science or equivalent course from any recognized Board with minimum 45% marks for open and 40% marks for backward category students OR Three years Diploma from any recognised Board of Technical Education or its equivalent",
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
      { title: "Winemaker", description: "Winemakers are professionals who are tasked with different aspects of winemaking such as grape processing, fermentation, wine production, and bottling." },
      { title: "Vineyard Manager", description: "Vineyard managers are responsible for cultivating grapes, harvesting the produce, and ensuring top-notch grape quality by properly maintaining the vineyard." },
      { title: "Wine Lab Technician", description: "Wine lab technicians are professionals tasked with analysing grapes to understand its chemical and microbiological composition, which ultimately influences the taste of the wine." },
      { title: "Quality Control Specialist", description: "Quality control specialists in a vineyard are responsible for ensuring the overall quality and safety of the produced wine to make sure they are fit for consumption and sale." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
