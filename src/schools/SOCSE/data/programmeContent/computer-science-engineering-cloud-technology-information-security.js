// Course-specific content for: /computer-science/btech-cloud-technology-and-information-security-esds
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/cse-ctis (not /public).
// Lab photos, the CO/PO/PSO text + PDF and the fee eligibility wording are shared with the
// B.Tech CSE page (computer-science-engineering.js), so they are reused from there.
import cse from "./computer-science-engineering.js";
import syllabusSem3 from "../../../../assets/pdfs/cse-ctis/btech-ctis-sem-iii.pdf";
import syllabusSem5 from "../../../../assets/pdfs/cse-ctis/btech-ctis-sem-v.pdf";

export default {
  overview: {
  "heading": "About Cloud Technology and Information Security",
  "body": [
    "Cloud technology is one of the latest buzzwords in the tech and IT industry due to its numerous applications. Cloud technology helps the user save large amounts of data on a remote server without having to purchase the entire server set-up. It helps the user pay a subscription fee, depending on the amount of server space the user requires.",
    "Information security, on the other hand, is a tech that secures data saved through cloud technology. It refers to the practice of safeguarding sensitive and private data from online hackers, malware, and other similar threats. Cyber security in cloud computing has become extremely important as the number of people dependent on cloud technology is constantly increasing.",
    "Sandip University’s School of Computer Science and Engineering (SOCSE) offers B.Tech in Computer Science with specialisation in Cloud Technology and Information Security. This program is created bearing in mind the current and future challenges of the IT industry. Students are trained in high-tech computer labs where they hone their skills to become employable cloud technology experts.",
    "At Sandip University, you can acquire the necessary skills and training to transform into a professional capable of working in industries related to cloud technology and information security."
  ]
},

  syllabus: {
    heading: "Syllabus",
    table: {
      headGroups: [
        { label: "Second Year B.TECH", span: 2 },
        { label: "Third Year B.TECH", span: 2 },
        { label: "Final Year B.TECH", span: 2 },
      ],
      columns: ["SEM-III", "SEM-IV", "SEM-V", "SEM-VI", "SEM-VII", "SEM-VIII"],
      rows: [
        [
          { label: "Syllabus (2026 Pattern)", url: syllabusSem3 },
          "–",
          { label: "Syllabus (2024 Pattern)", url: syllabusSem5 },
          "–",
          // Final-year syllabus PDF not supplied yet — shown as "Coming soon".
          { label: "Syllabus (2023 Pattern)", url: "#" },
          "–",
        ],
      ],
    },
  },

  outcomes: cse.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        group: "School of Computer Sciences & Engineering (UG)",
        title: "B. Tech CSE with specialisation in Cloud Technology and Information Security",
        facts: [
          { label: "Semesters", value: "8" },
          { label: "Years", value: "4" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs 1,95,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs 2,05,000/-" },
        linkWords: cse.fees.programmes[0].linkWords,
        eligibility: cse.fees.programmes[0].eligibility,
      },
      {
        group: "School of Computer Sciences & Engineering (UG-Lateral Entry)",
        title: "B. Tech CSE with specialisation in Cloud Technology and Information Security",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs 1,95,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs 2,05,000/-" },
        linkWords: cse.fees.programmes[1].linkWords,
        eligibility: cse.fees.programmes[1].eligibility,
      },
    ],
    itemsHeading: "Note:",
    items: cse.fees.items,
  },

  labs: cse.labs,

  career: {
    heading: "Career Opportunities in Cloud Technology and Information Security",
    cards: [
  {
    "title": "Cloud Security Engineer",
    "description": "Cloud security engineers are responsible for analysing, building, maintaining, and innovating cloud systems, and detect threats within the system to safeguard the data on the system."
  },
  {
    "title": "Cloud Architect",
    "description": "Cloud architects are tasked with creating a viable strategy regarding the implementation of cloud technology within a company’s framework."
  },
  {
    "title": "Cloud Platform Engineer",
    "description": "Cloud platform engineers are hired by businesses to maintain, regulate, and upgrade their cloud computing systems on a regular basis."
  },
  {
    "title": "Information Security Manager",
    "description": "Information security managers ensure that all security tools and protocols are functioning accurately to avoid any breach of security measures implemented to safeguard a company’s data."
  }
],
  },
};
