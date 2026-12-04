// Content for /schools/science/msc-forensic-science  (M.Sc. Forensic Science)
// Migrated from https://www.sandipuniversity.edu.in/science/msc-forensic-science.php (scraped content.txt:
//   msc-forensic-science).
//
// Assets: lab photos in src/assets/images/programs/science/labs/general/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/msc-forensic-science/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no achievements (placeholder); no Board of Studies data (placeholder).
//   Notes: PO text is the generic engineering PO list, PEOs/PSOs identical to B.Sc. Forensic Science; 'Crime Scene
//   Investigator' career card appears twice in source with different text (both kept); Benefits of the Program kept
//   as extra section.

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/msc-forensic-science/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/general/*.jpg", { eager: true, import: "default" }),
  "Microbiology Lab",
);

export default {
  overview: {
    body: "Whether you are seeking a career specifically in the forensic sciences or hoping to advance your skills in law enforcement, lab work, law, investigation, or another profession, you’ll learn valuable and applicable skills in this leading-edge field with a Master of Forensic Sciences. M.Sc. in Forensic Sciences is a 2-year full-time postgraduate course that is divided into 4 semesters. The program is designed to help students understand the role of forensics in the criminal justice system and contribute effectively to the field. Sandip University has diverse faculties in different areas of science to guide students and direct projects through the complexities of this important field. Sandip University is one of the best universities in Maharashtra. The program offered by Sandip University was created after careful consultation between the university's experienced faculty and industry experts. This collaboration helps students receive a competency-based education that prepares them for the job market.",
  },

  benefits: {
    title: "Benefits of the Program",
    items: [
      "Students train in state-of-the-art labs and receive industry-synchronized hands-on training and employable skills.",
      "Curriculum and training pedagogies are developed in collaboration with industry experts to bridge the gap between industry and academia.",
      "Professionals with this degree can pursue higher education in the field or join major public sector law enforcement agencies.",
      "Sandip University hosts workshops, seminars, webinars and guest lectures to give students insight into the industry.",
    ],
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
      PG: {
        facts: [
          { label: "Duration", value: "2 Years / 4 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹80,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹90,000 / year" },
        ],
        eligibility: "Graduation in Forensic Science / B.Sc. in any branch of Science (Physics, Chemistry, Mathematics, Botany, Zoology, Biotechnology, Microbiology, Biochemistry, Bioinformatics, Biophysics, Anthropology / Medicine / B.Pharma with at least 50 % marks in Open Category and 45 % marks in reserved categories.",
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
      { title: "Analytical Chemist", description: "Analytical chemists may perform basic laboratory research, perform process and product development, design instruments used in analytical analyses, teach, or work in marketing and law. Typical duties include Conducting qualitative and quantitative analysis." },
      { title: "Biomedical Scientist", description: "Biomedical scientists perform a variety of laboratory and scientific tests to help diagnose and treat disease. Operating rooms, accident and emergency departments (A&E), and many other hospital departments cannot function without biomedical scientists." },
      { title: "Crime Scene Investigator", description: "Crime scene investigators are typically hired by law enforcement agencies or coroners to identify and preserve evidence from crime scenes. They take notes at the crime scene and use them in combination with photographs and other details to give a written account of what they saw." },
      { title: "Detective", description: "A detective is an expert in seeking information and investigating the circumstances of a situation to solve a crime or uncover details in a civil case." },
      { title: "Clinical Forensic Medical Experts", description: "Clinical forensic specialists are responsible for autopsies on corpses to determine the cause, circumstances, time, and circumstances of death." },
      { title: "Crime Scene Investigator", description: "Crime scene investigators are responsible for investigating crime scenes to find clues related to solving crimes." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
