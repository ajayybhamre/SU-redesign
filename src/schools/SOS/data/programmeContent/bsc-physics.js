// Content for /schools/science/bsc-physics  (B.Sc.(Physics))
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-physics.php (scraped content.txt: bsc-physics).
//
// Assets: lab photos in src/assets/images/programs/science/labs/physics/ (shared set); CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no syllabus PDF (placeholder); no achievements (placeholder); no Board of
//   Studies data (placeholder). Notes: PO text is the generic engineering PO list copied from the source; PSOs/POs
//   are identical to M.Sc. Physics. No syllabus PDF.

import { photosFrom } from "./assetHelpers.js";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/physics/*.jpg", { eager: true, import: "default" }),
  "Physics Lab",
);

export default {
  overview: {
    body: "B.Sc. in Physics is one of the most popular undergraduate science degrees, spanning three years and six semesters. This program focuses on the fundamentals of physics and includes relevant topics like quantum mechanics, optics, theory of relativity, nuclear physics, and thermodynamics. Sandip University is one of the top colleges for B.Sc. Physics in Nashik. At Sandip University, this program is taught by professionals holding qualifications and work experience from leading IITs and NITs across the nation. Hence, students are trained by the best and the brightest in the field. Sandip University’s high-tech campus is equipped with advanced labs, modern classrooms, and other facilities to provide students with a comprehensive education in physics. The course curriculum is designed to provide students with balanced academic knowledge and practical skills in the field. As one of the best physics colleges in Nashik, Sandip University also provides 100% placement assistance to students along with compulsory internships. These internships provide students with necessary industry exposure and work experience needed to carve a niche for themselves in the industry. Build a bright and thriving global career in the world of physics at Sandip University!",
  },

  syllabus: {
    body: "Syllabus will be published soon.",
    links: [
      { label: "Syllabus", url: "#" },
    ],
  },

  outcomes: {
    groups: [
      {
        heading: "Programme Educational Objectives (PEOs)",
        items: [
          "PEO1: To apply graduate-level knowledge and solve problems in the areas of physical sciences.",
          "PEO2: An ability to conduct and/or demonstrate and/or design the experiment as well as to analyze and interpret the data",
          "PEO3: An ability to function on multidisciplinary areas through the selection of advanced electives.",
          "PEO4: An ability to pursue research and achieve career goals.",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Engineering Knowledge Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.",
          "PO2: Problem Analysis Identify, formulate, review research literature, and analyse complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences and engineering sciences.",
          "PO3: Design /Development of Solutions Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations",
          "PO4: Conduct Investigations of Complex Problems Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions for complex problems.",
          "PO5: Modern Tool Usage Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modelling to complex engineering activities with an understanding of the limitations.",
          "PO6: The Engineer and Society Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.",
          "PO7: Environment and Sustainability Understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.",
          "PO8: Ethics Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.",
          "PO9: Individual and Team Work Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.",
          "PO10: Communication Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.",
          "PO11: Project Management and Finance Demonstrate knowledge and understanding of the engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.",
          "PO12: Life-long Learning – Recognize the need for, and have the preparation and ability to engage in independent and lifelong learning in the broadest context of technological change.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: To apply graduate-level knowledge and solve problems in the areas of electrodynamics, quantum mechanics, classical mechanics, statistical mechanics, mathematical physics and nanoscience and nanotechnology.",
          "PSO2: Able to associate the learning from the softwares viz. Scilab, VESTA, Origin related to understand and interpret the data related to the physical sciences.",
          "PSO3: Apply experimental techniques (chemical bath deposition, SILAR, dip coating, spin coating) to synthesize thin films and nanomaterials",
          "PSO4: To provide a systematic understanding of the concepts and theories of mathematics and analyze the situations.",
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
        eligibility: "10 + 2 with Physics and Mathematics as compulsory subjects and 40 % & 45% aggregate percentage for reserved category and general category respectively",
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
      { title: "Radiologist Assistant", description: "Radiologist assistants are professionals who assist radiologists in patient care, assessing a patient’s reports, managing radiation procedures to ease a patient’s medical experience." },
      { title: "Senior Physicist", description: "A senior physicist is responsible for conducting experiments, overseeing research, solving problems that arise in the lab, developing computer simulations, and publishing research findings." },
      { title: "Radiation Oncologist", description: "Radiation oncologists are responsible for diagnosing a patient, recommending relevant care, and protecting patients from the adverse effects of radiation therapy during the treatment." },
      { title: "Consulting Physicist", description: "A consulting physicist works with diverse clients, utilising their data, knowledge, and analytical skills to help clients find proper and viable solutions within the scope of their industry." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
