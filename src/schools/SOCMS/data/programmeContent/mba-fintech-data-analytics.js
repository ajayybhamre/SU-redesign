// Content for /schools/management/mba-fintech-data-analytics  (MBA in Fintech & Data Analytics)
// Migrated from https://www.sandipuniversity.edu.in/management/mba-fintech-data-analytics.php (scraped content.txt: mba-fintech-data-analytics).
//
// Assets: shared SOCMS lab photos in src/assets/images/programs/management/labs/; shared PDFs in src/assets/pdfs/programs/management/ (co-po-pso-mba.pdf).
// Source gaps: no syllabus PDF on the source page (placeholder); no hero banner or tagline; no achievement data; no Board of Studies data; no fee-structure text beyond the table; fees differ from the other MBAs (₹1,45,000 / year) and eligibility is B.E./B.Tech in CSE/IT/ECE or related.

import { photosFrom } from "./assetHelpers.js";
import coPdf from "../../../../assets/pdfs/programs/management/co-po-pso-mba.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/management/labs/*.jpg", { eager: true, import: "default" }),
  "SOCMS Labs & Classrooms",
);

export default {
  overview: {
    body: "Sandip University’s MBA Fintech and Data Analytics course is a postgraduate program spread across two years and four semesters. Sandip University is one of the best Fintech MBA colleges in Maharashtra that offers this program for eligible students. The program combines cutting-edge financial technology with powerful data science strategies. Students learn about how artificial intelligence, blockchain, and digital banking are reshaping global financial markets. This program is the right combination of classic business leadership skills with technical data skills for a career in the highly evolving financial sector. Faculty with experience and qualifications from top IIMs mentor students at Sandip University. The curriculum is designed for the modern digital economy. It teaches students about risk management, predictive modelling, algorithmic trading, and big data visualisation. Real-world case studies, financial software training and simulation exercises are a part of the curriculum. Sandip University’s 300+ acre campus provides the perfect environment for management studies in fintech. Students are encouraged to pursue compulsory internships to gain real-world work experience in the fintech industry. Students receive 100% placement assistance through annual campus placement drives. The Training and Placement Cell grooms students through mock interviews to give them confidence to face corporate interviews. Sandip University is the ideal university for rapid career growth in one of the world's most profitable and tech-driven industries.",
  },
  syllabus: {
    body: "Syllabus will be published soon.",
    links: [
      {
        label: "Syllabus",
        url: "#",
      },
    ],
  },
  outcomes: {
    cta: {
      label: "Download Course Outcomes (COs)",
      url: coPdf,
    },
    groups: [
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Apply knowledge of management theories and practices to solve business problems.",
          "PO2: Foster analytical and critical thinking abilities for data-based decision making.",
          "PO3: Develop value-based leadership ability.",
          "PO4: Understand, analyze, and communicate global, economic, legal, and ethical aspects of business.",
          "PO5: Lead themselves and others in the achievement of organizational goals, contributing effectively to a team environment.",
          "PO6: Apply the fundamental knowledge of management sciences to optimally solve complex business problems.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: Inculcate the ability to gain multidisciplinary knowledge through simulated problems, case analysis, projects, and industrial training.",
          "PSO2: Demonstrate the practice of professional ethics and standards for societal and environmental well-being.",
          "PSO3: Apply professional standards, theory, and research to address business problems within specific concentrations.",
          "PSO4: Recognize the need to adapt business practices to the opportunities and challenges of an evolving global environment.",
        ],
      },
    ],
  },
  fees: {
    tables: {
      PG: {
        facts: [
          {
            label: "Duration",
            value: "2 Years / 4 Sem",
          },
          {
            label: "Mode",
            value: "Semester",
          },
          {
            label: "Academic Fees",
            value: "₹1,35,000 / year",
          },
          {
            label: "Special Fees",
            value: "₹10,000 / year",
            note: "Incl. Library & Examination Fees",
          },
          {
            label: "Total Fees",
            value: "₹1,45,000 / year",
          },
        ],
        eligibility: "Bachelor’s degree in engineering/technology (B. E./B. Tech) in CSE / IT / ECE or related fields. Minimum 50% aggregate marks (45% for reserved categories as per norms).",
      },
    },
    notes: [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 deposit (at the time of admission only, refundable; minimum 4 occupancy).",
      "Transportation Fees as applicable, based on Route and Pick Up Point.",
      "Uniform Cost ₹6,000/-.",
    ],
  },
  labs: {
    images: labPhotos,
  },
  achievement: {
    body: "Achievements details will be updated soon.",
  },
  career: {
    cards: [
      {
        title: "FinTech Product Manager",
        description: "Fintech product managers are tasked with developing financial products like mobile banking apps, digital wallets and digital payment portals by working closely with a team of developers.",
      },
      {
        title: "Financial Data Analyst",
        description: "Financial data analysts collect, clean, and analyse massive amounts of digital data to find hidden market trends and customer behaviour to help businesses make informed financial decisions.",
      },
      {
        title: "Risk Analytics Manager",
        description: "Risk analytics managers use predictive modelling and data science to evaluate financial threats, risky investments, and credit defaults to safeguard banking and financial institutions.",
      },
      {
        title: "Business Intelligence Developer",
        description: "Business intelligence developers are tasked with developing data architectures, dashboards and reporting systems that financial companies use daily to streamline their operations.",
      },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
