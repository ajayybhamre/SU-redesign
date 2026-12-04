// Content for /schools/science/bsc-forensic-science-criminology  (B.Sc. Forensic Science and Criminology)
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-forensic-science-and-criminology.php (scraped
//   content.txt: bsc-forensic-science-criminology).
//
// Assets: lab photos in src/assets/images/programs/science/labs/chemistry/ (shared set); syllabus PDF in
//   src/assets/pdfs/programs/bsc-forensic-science-criminology/course-structure.pdf.
// Source gaps: no hero image or tagline; no CO PDF; no PEO/PO/PSO text (placeholder outcomes); no achievements
//   (placeholder); no Board of Studies data (placeholder). Notes: Source fee table is headed SCHOOL OF SCIENCE (PG)
//   although the programme is UG; keyed UG here. No outcomes text or CO PDF in source; syllabus PDF reuses the label
//   'Curriculum' (source link points at B.Sc. Forensic Science).

import { photosFrom } from "./assetHelpers.js";
import courseStructure from "../../../../assets/pdfs/programs/bsc-forensic-science-criminology/course-structure.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/science/labs/chemistry/*.jpg", { eager: true, import: "default" }),
  "Chemistry Lab",
);

export default {
  overview: {
    body: "B.Sc. Forensic Science and Criminology is a contemporary undergraduate programme designed for students who aspire to build careers in criminal investigation, forensic analysis, cybercrime detection, criminal psychology, and public safety. As crime continues to evolve in the digital era, there is a growing demand for professionals who possess a strong understanding of criminal behaviour, investigation techniques, forensic methodologies, and the justice system. The programme at Sandip University is carefully structured to provide students with a comprehensive understanding of crime, its causes, criminal behaviour patterns, investigative procedures, and the response of society through legal and correctional systems. Students gain valuable knowledge of both theoretical concepts and practical applications relevant to modern criminal justice and forensic science. Today, the field of criminology extends far beyond traditional policing. It integrates emerging domains such as cybersecurity, digital forensics, criminal psychology, intelligence analysis, forensic investigation, behavioural science, and social research. This interdisciplinary approach enables students to develop analytical, investigative, and problem-solving skills that are highly valued across various sectors. The curriculum covers a wide range of subjects including Criminal Psychology, Cybercrime Awareness, Criminal Law Fundamentals, Sociology of Crime, Victimology, Forensic Science Basics, Investigation Procedures, Correctional Administration, and Juvenile Justice Systems. Through academic learning, case studies, practical exposure, and research-based activities, students gain a deeper understanding of crime and its impact on society. Sandip University provides an advanced learning environment that fosters critical thinking, ethical awareness, investigative aptitude, and research capabilities. The programme prepares graduates for diverse career opportunities in forensic laboratories, law enforcement agencies, cybersecurity organizations, intelligence services, legal support systems, correctional institutions, and higher studies in forensic science, criminology, and related disciplines.",
  },

  syllabus: {
    links: [
      { label: "Curriculum", url: courseStructure },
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
          { label: "Academic Fees", value: "₹1,00,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹1,10,000 / year" },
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
      { title: "Criminologist", description: "Criminologists study crime patterns, criminal behaviour, and social factors influencing crime. They conduct research and provide valuable insights that help improve crime prevention strategies and public safety policies." },
      { title: "Crime Analyst", description: "Crime Analysts collect, examine, and interpret crime-related data to identify trends, patterns, and emerging threats. Their findings assist law enforcement agencies in planning investigations and preventive measures." },
      { title: "Cybercrime Support Professional", description: "Cybercrime professionals support digital investigations by assisting in cybercrime awareness, online fraud analysis, digital evidence management, and cybersecurity-related investigative processes." },
      { title: "Forensic Support Associate", description: "Forensic Support Associates assist forensic experts in evidence documentation, laboratory coordination, crime scene support, and investigation-related activities essential for criminal justice proceedings." },
      { title: "Intelligence Support Analyst", description: "Intelligence Support Analysts work with investigative teams to analyse information, identify potential risks, prepare intelligence reports, and support decision-making in security and law enforcement environments." },
      { title: "Social Research Associate", description: "Social Research Associates study the social impact of crime, public safety issues, and criminal justice systems. They contribute to policy research, behavioural studies, and community development initiatives." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
