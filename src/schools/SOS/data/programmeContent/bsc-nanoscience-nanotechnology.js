// Content for /schools/science/bsc-nanoscience-nanotechnology  (B.Sc. Nanoscience and Nanotechnology)
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-nanoscience-and-nanotechnology.php (scraped
//   content.txt: bsc-nanoscience-nanotechnology).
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
    body: "B.Sc. in Nanoscience and Nanotechnology is a comprehensive undergraduate degree program divided into six semesters across three years. This is a highly specialised program designed to train students in the manipulation of matter at the nanoscale. Nanoscience and nanotechnology are interdisciplinary fields which rely on principles of chemistry, physics, and material science. These branches of science have far-reaching applications in fields like healthcare, energy, engineering, electronics, pharmacy, and material science. Sandip University has analysed the future scope of nanotechnology in India, and has designed the curriculum to include topics like Properties of Nanomaterials, Electron Microscopy, and Industrial Application of Nanomaterials to provide students with a dynamic understanding of nanoscience and nanotechnology. Students are taught in high-tech classrooms for knowledge enhancement, and trained in fully-equipped labs for industry-led skill development. Faculty members holding qualifications from top IITs and NITs further facilitate student excellence in this field. Students can participate in top nanoscience research programs in Nashik at Sandip University with a global reach to design a world class career in the industry of their choice. Explore the full potential of a B.Sc. Nanoscience and Nanotechnology program at Sandip University!",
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
          { label: "Academic Fees", value: "₹33,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹40,000 / year" },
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
      { title: "Medical Nanotechnologist", description: "Medical nanotechnologies implement the principles of nanotechnology in scientific medicine to enhance drug delivery systems, patient diagnostics, and other medical fields." },
      { title: "Pharmaceutical Scientist", description: "Pharmaceutical scientists use the principles of nanoscience and nanotechnology to develop new medicines and therapies to enhance patient care and recovery." },
      { title: "Development Engineer", description: "A development engineer designs and implements nanoscale technologies to develop a product and ensure that the manufacturing process is improved." },
      { title: "Research Scientist", description: "Research scientists involved in the field of nanoscience and nanotechnology conduct path-breaking research, develop new devices, and publish research papers to develop new materials." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
