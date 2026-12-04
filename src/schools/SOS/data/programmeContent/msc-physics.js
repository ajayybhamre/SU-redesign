// Content for /schools/science/msc-physics  (M.Sc. (Physics))
// Migrated from https://www.sandipuniversity.edu.in/science/msc-physics.php (scraped content.txt: msc-physics).
//
// Assets: lab photos in src/assets/images/programs/science/labs/physics/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/msc-physics/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf; report PDFs in src/assets/pdfs/programs/msc-physics/.
// Source gaps: no hero image or tagline; no Board of Studies data (placeholder). Notes: PO text is the generic
//   engineering PO list; PEOs/PSOs are identical to B.Sc. Physics (copy-paste in source).

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/msc-physics/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";
import reportOnIitbInternship from "../../../../assets/pdfs/programs/msc-physics/report-on-iitb-internship.pdf";
import reportOnSilvasa2018 from "../../../../assets/pdfs/programs/msc-physics/report-on-silvasa-2018.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/physics/*.jpg", { eager: true, import: "default" }),
  "Physics Lab",
);

export default {
  overview: {
    body: "Blessed with beautiful nature and as one of the top M.Sc in Physics colleges in Nashik, Sandip University offers the best learning environment with the spacious classroom and laboratory facilities for the learners. A friendly academic atmosphere with the simplified administrative practices enables the spectrum of students to easily feel accommodated in the university. A deep insight into nature comes through an understanding of the concepts in physics assisted by the mathematical language. Master of Science in Physics (Degree and Part-Time) programmes at School of Science, Sandip University offers a unique opportunity for the students of all ages to participate in the learning, understanding and enjoying the concepts in physics. M.Sc in Physics programme is uniquely designed and available with the specialised courses in quantum computing and nanotechnology making it a one-of-a-kind programme in India. The global perspective of education related to physics is incorporated in the curriculum. With an intake of 18 students, the individual level attention is maintained and sheltered. Particular attention is paid for the inculcation of sincerity and forbearance in practising the profession. After completing this program students will strive to become eminent academicians, scientists or professionals who are true to their work and intentions. All the programs offered by Sandip University are further enhanced through workshops, seminars, guest lectures, industry visits, fieldwork, and many such academically relevant activities. At Sandip University, students are also encouraged to participate in extracurricular activities to ensure their all-round development. Sandip University can help you gain a holistic education that can lead to a global career in physics.",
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
      PG: {
        facts: [
          { label: "Duration", value: "2 Years / 4 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹12,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹19,000 / year" },
        ],
        eligibility: "BSc (any branch) or BE/BTech with Physics and Mathematics courses with aggregate 50% for general category or & 45 % for SC / ST / OBC",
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
      "Report on IIT-B Internship",
      "Report on Silvasa 2018",
    ],
  },

  reports: {
    title: "Reports",
    links: [
      { label: "Report on IIT-B Internship", url: reportOnIitbInternship },
      { label: "Report on Silvasa 2018", url: reportOnSilvasa2018 },
    ],
  },

  career: {
    cards: [
      { title: "Research Scientist", description: "Research scientists conduct relevant research to prove or dispute theories related to physics, making noteworthy contributions to the field of physics." },
      { title: "Medical Physicist", description: "Medical physicists are professionals who assist medical staff such as doctors or nurses to diagnose illnesses in patients, and offer relevant treatments, when possible." },
      { title: "Radiation Physicist", description: "Radiation physicists are employed in pathology labs and hospitals to ensure that devices that use radiation are functioning smoothly and accurately." },
      { title: "Research Associate", description: "Research associates work closely with research scientists and are a part of a team or research project to carry out necessary research in the field of physics." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
