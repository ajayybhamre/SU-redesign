// Course-specific content for: /computer-science/btech-cyber-security-and-forensic-ibm
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/cse-csf (not /public).
// Lab photos, the CO/PO/PSO text + PDF and the fee eligibility wording are shared with the
// B.Tech CSE page (computer-science-engineering.js), so they are reused from there.
import cse from "./computer-science-engineering.js";
import syllabusSem3 from "../../../../assets/pdfs/cse-csf/btech-csf-sem-iii.pdf";
import syllabusSem5 from "../../../../assets/pdfs/cse-csf/btech-csf-sem-v.pdf";

export default {
  overview: {
  "heading": "B.Tech CSE - Specialisation in Cyber Security and Forensics",
  "body": [
    "School of Computer Science and Engineering offers a four-year B.Tech course in Cyber Security and Forensic. As a leading cyber security engineering college in Nashik, we prepare our syllabus after considering the top global universities so that we can equip our students with the best training and knowledge.",
    "Students pursuing cyber security and forensic courses are eligible for career in ethical hacking and cyber security. The syllabus includes cryptography, network security, and many more. Graduates of B.Tech in cyber security and forensics have an optimum understanding of detecting, analyzing, and securing information using technology and the latest tools.",
    "Therefore, our students can protect computer system and programs from cyber attacks in real-world scenarios, which they learn during their internship on diverse projects from the top MNCs."
  ],
  "itemsHeading": "The benefits of internships after completing cyber security and forensic courses are:",
  "items": [
    "Hands-on experience",
    "Skill development",
    "Networking",
    "Resume enhancement",
    "Career Advancement",
    "Understanding the industry",
    "Staying updated"
  ],
  "cards": [
    "Internships are necessary to get an experience certificate, which is beneficial while getting a full-time job. Therefore, enroll yourself in the best cyber security courses from Sandip University for a bright future.",
    "Call us now for admission-related queries!"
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
        title: "B. Tech CSE with Specialisation in Cyber Security and Forensics",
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
        title: "B. Tech CSE with Specialisation in Cyber Security and Forensics",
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
    heading: "Career Opportunities in Cyber Security and Forensics",
    cards: [
  {
    "title": "Cyber Forensics Analyst",
    "description": "This role analyses digital evidence and investigates computer security incidents to derive useful information to support system/network vulnerability mitigation."
  },
  {
    "title": "Cyber Security Analyst",
    "description": "Cybersecurity analysts are trained cyber professionals who specialise in network and IT infrastructure security."
  },
  {
    "title": "Senior Information Security Engineer",
    "description": "Act as an internal consultant on using tools and redesigning processes to improve delivery"
  },
  {
    "title": "Data Scientist",
    "description": "Data scientists are primarily focused on creating and deriving value from the insights of data analysts."
  }
],
  },
};
