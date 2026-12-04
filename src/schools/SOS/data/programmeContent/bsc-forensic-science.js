// Content for /schools/science/bsc-forensic-science  (B.Sc. Forensic Science)
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-forensic-science.php (scraped content.txt:
//   bsc-forensic-science).
//
// Assets: lab photos in src/assets/images/programs/science/labs/general/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/bsc-forensic-science/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no achievements (placeholder); no Board of Studies data (placeholder).
//   Notes: PO text is the generic engineering PO list copied from the source. Source says 'Not Data Yet..' for
//   achievements.

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/bsc-forensic-science/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/general/*.jpg", { eager: true, import: "default" }),
  "Microbiology Lab",
);

export default {
  overview: {
    body: "One of the top B.Sc forensic science colleges in Nashik, Sandip University offers a Bachelor of Science degree with a specialisation in Forensic Science. The program runs for three years and six semesters. Students who choose this program acquire in-depth knowledge of a variety of forensic topics. Students graduating from Sandip University's Interdisciplinary Bachelor's Degree in Forensics will be taught statistical methods for data analysis, Advanced Chemistry and Laboratory Practices and Biological Methods in Forensics. The program is designed to help students understand the role of forensics in the criminal justice system and contribute effectively to the field. Sandip University has diverse faculties in different areas of science to guide students and direct projects through the complexities of this important field. Sandip University is one of the best university in Maharashtra. All programs offered by Sandip University are created after careful consultation between the university's experienced faculty and industry experts. This collaboration helps students receive a competency-based education that prepares them for the job market",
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
          "PEO1: To provide student’s knowledge and insight in basic and applied sciences so that they can work as forensic professional.",
          "PEO2: To prepare the students skilled in implementing current and emerging technologies and software practices for detection, analyses, and evaluation of forensic evidence.",
          "PEO3: To prepare the students in leading the multidisciplinary teams with professional competencies to extend his experiences, abilities and dexterities in scientific investigations to give unbiased and firm scientific opinions in the courts.",
          "PEO4: To serve the society not solely as forensic expert but as a contributor towards healthy, secure and vibrant society by making people alert about various methods adopted by the criminals for committing the crimes.",
          "PEO5: To develop teaching skills, subject knowledge in the course of their study which will help them to shine in various fields.",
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
          "PSO1: Understand the concepts of basic and applied sciences including psychology and its applications in forensics.",
          "PSO2: Analyze the sample in field and laboratory test of crime exhibits with the latest norms and standards.",
          "PSO3: Evaluate the results of various techniques and make decisions on simple or complex forensic problems.",
          "PSO4: Design and develop research based solutions of complex forensic problems.",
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
          { label: "Academic Fees", value: "₹75,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹85,000 / year" },
        ],
        eligibility: "Passed 10+2 science or equivalent course from any recognised Board with minimum 45% marks for open and 40% marks for backward category students OR Three years Diploma from any recognised Board of Technical Education or its equivalent",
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
      { title: "Forensic Expert", description: "A forensic expert is a person who collects, preserves, and scientifically analyses objects in question for investigation" },
      { title: "Drug Analyst", description: "Drug analysts are responsible for performing various tests on a drug to verify its quality and composition and to determine its use accordingly." },
      { title: "Crime Laboratory Analyst", description: "Crime laboratory analysts, also known as forensic technicians, examine and process crime scene evidence to determine what it is and how relevant it is to an investigation." },
      { title: "Forensic Toxicologist", description: "A forensic toxicologist is an expert who analyses a person's body for the presence of drugs, alcohol, poisons, or other foreign substances and determines whether it was the cause of death." },
      { title: "Clinical Forensic Medical Experts", description: "Clinical forensic specialists are responsible for autopsies on corpses to determine the cause, circumstances, time, and circumstances of death." },
      { title: "Crime Scene Investigator", description: "Crime scene investigators are responsible for investigating crime scenes to find clues related to solving crimes." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
