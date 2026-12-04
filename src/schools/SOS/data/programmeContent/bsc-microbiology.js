// Content for /schools/science/bsc-microbiology  (B.Sc. (Microbiology))
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-microbiology.php (scraped content.txt:
//   bsc-microbiology).
//
// Assets: lab photos in src/assets/images/programs/science/labs/general/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/bsc-microbiology/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf; report PDFs in src/assets/pdfs/programs/bsc-microbiology/.
// Source gaps: no hero image or tagline; no Board of Studies data (placeholder). Notes: PO text is the generic
//   engineering PO list copied from the source (mentions engineering); PSOs are microbiology-specific. Source
//   achievement list (Spectrum 2018, IIT-B internship, Silvasa 2018) is kept as achievement items with the PDFs under
//   a Reports section.

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/bsc-microbiology/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";
import eventPhysics from "../../../../assets/pdfs/programs/bsc-microbiology/event-physics.pdf";
import reportOnIitbInternship from "../../../../assets/pdfs/programs/bsc-microbiology/report-on-iitb-internship.pdf";
import reportOnSilvasa2018 from "../../../../assets/pdfs/programs/bsc-microbiology/report-on-silvasa-2018.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/general/*.jpg", { eager: true, import: "default" }),
  "Microbiology Lab",
);

export default {
  overview: {
    body: "Sandip University offers a Bachelor of Science degree with a specialisation in Microbiology. The program runs for three years and six semesters. Students who choose this program acquire in-depth knowledge of a variety of microbiology topics. Students graduating from Sandip University's Bachelor of Science in Microbiology are taught genetics, cell remodeling, metabolism, biochemistry, cell biology, genetic biology, food microbiology, and more. The program is structured so that relevant priority is placed on these microbiological topics. Sandip University has excellent laboratories with state-of-the-art facilities to enable all students to put their theoretical knowledge into practice. Sandip University is one of the best scientific universities in Maharashtra. All programs offered by Sandip University are created after careful consultation between the university's experienced faculty and industry experts. This collaboration helps students receive a competency-based education that prepares them for the job market. All programs offered by Sandip University are further enhanced through workshops, seminars, guest lectures, industry visits, fieldwork, and many such academically relevant activities. At Sandip University, students are also encouraged to participate in extracurricular activities to ensure their full development.",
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
          "PO1: Engineering Knowledge Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.",
          "PO2: Problem Analysis Identify, formulate, review research literature, and analyse complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences and engineering sciences.",
          "PO3: Design /Development of Solutions Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations.",
          "PO4: Conduct Investigations of Complex Problems Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions for complex problems.",
          "PO5: Modern Tool Usage Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modelling to complex engineering activities with an understanding of the limitations.",
          "PO6: The Engineer and Society Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.",
          "PO7: Environment and Sustainability understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.",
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
          "PSO1: Explain the principle approach of various microbial interactions.",
          "PSO2: Apply the concept of advance studies for the understanding of principles, proposing hypothesis, problem solving, and identification of biological species.",
          "PSO3: Arriving to logical conclusion by developing skills in identification and characterization of specific microbes using documented laboratory procedures.",
          "PSO4: Adopt a self-learning approach to figure out the setup of industrial operations in order to promote entrepreneurship.",
          "PSO5: Gain knowledge of molecular techniques.",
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
          { label: "Academic Fees", value: "₹34,000 / year" },
          { label: "Special Fees", value: "₹6,000 / year", note: "Incl. Library & Examination Fees" },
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
    items: [
      "Spectrum 2018",
      "Report on IIT-B Internship",
      "Report on Silvasa 2018",
    ],
  },

  reports: {
    title: "Reports",
    links: [
      { label: "Spectrum 2018", url: eventPhysics },
      { label: "Report on IIT-B Internship", url: reportOnIitbInternship },
      { label: "Report on Silvasa 2018", url: reportOnSilvasa2018 },
    ],
  },

  career: {
    cards: [
      { title: "Microbiologist", description: "Microbiologists study infectious diseases and the microbes that are responsible for spreading them. Microbiologists can work in various companies. Some of the spheres in which they can work include Agriculture Department, Chemical Industries, Beverage Industry, Food Industry and Environmental Agencies." },
      { title: "Biomedical Scientist", description: "Biomedical scientists work to improve human health. Biomedical scientists work in tandem with the health sciences. They are responsible for designing studies, testing, and developing new treatment regimens for a variety of health problems." },
      { title: "Clinical Research Associate", description: "Clinical Research Associates are responsible for managing, preparing, and organizing clinical studies." },
      { title: "Healthcare Scientists, Immunology", description: "Medical scientists working in immunology departments are responsible for diagnosing, monitoring, and treating patients with various immune system problems and disorders." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
