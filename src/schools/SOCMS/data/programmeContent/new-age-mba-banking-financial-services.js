// Course-specific content for: /management/mba/index.php (Banking and Financial Services)
// The main site shows MBA (Business Analytics) and MBA (Banking and Financial Services) together; here each has its own page.
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/new-age-mba-banking-financial-services (not /public).
// The fee note is shared with BBA Financial Management (bba-financial-management.js).
import bbaFm from "./bba-financial-management.js";
import curriculumPdf from "../../../../assets/pdfs/new-age-mba-banking-financial-services/course-structure.pdf";
import coPdf from "../../../../assets/pdfs/new-age-mba-banking-financial-services/co-po-pso-mba-bfs.pdf";

export default {
  aboutUs: {
    title: "About Us",
    heading: "MBA (Banking and Financial Services)",
    body: [
      "The two-year MBA in Banking and Financial Management is endeavours to prepare impactful leaders of the future with an aim at advancing management knowledge.",
      "Classify: Sandip University’s leading Banking and Finance Courses in Nashik is designed for the Students who intends to acquire and/or upgrade business knowledge & skills, sector-specific skills in BFSI. The duration, of course, ensures to convert skills into traits.",
      "Characterise: The integrated industry programme is designed to introduce students to the current needs and requirements of the fast-growing primary sector globally and is aligned to prepare the students through the concept of knowing, doing and being.",
      "Co-create: The front-end alignment to enhance learning excellence and the back-end alignment to ensure career excellence with global academic partners and hiring organisation makes this programme highly engaging and exciting.",
      "Customise: Leading MBA in Banking and Finance colleges in Nashik understand the importance of integration of local and global requirements and required competencies and attributes to develop while undergoing the program ensures the highest ROI and lifelong learning.",
      "Some of the top Banking and Finance courses in Maharashtra aim to create future leaders and managers in the banking and financial services sector. The programme is meant for students passionate to pursue a career in the banking and financial services sector."
    ],
  },

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "MBA (Banking and Financial Services) - Curriculum", url: curriculumPdf }],
  },

  outcomes: {
    title: "PSO",
    heading: "MBA (Banking and Financial Services)",
    groups: [
      { heading: "Program Specific Outcomes (PSO)", items: [
        "PSO1: Ability to employ commerce skills to enhance coordination and ensure effective organizational functioning.",
        "PSO2: Ability to use knowledge gained for solving commerce & business problems."
      ] },
      { heading: "Program Specific Outcomes (PO's)", items: [
        "PO1: Apply the concepts related to Commerce, Accountancy, Economics, Management and other allied subjects in various commercial fields.",
        "PO2: Identify, compare and analyse the characteristics, structure, functioning and performance of banking and insurance companies",
        "PO3: Application of Information technology and digital tools in the domain of commerce as per technical skills required by the corporate",
        "PO4: Foster learning by providing in-depth and advanced knowledge in the areas of Finance, Accountancy and taxation for industry readiness",
        "PO5: Analyse and interpret the financial statements and accounting activities involved in the business.",
        "PO6: Analyse the appropriate legal compliance in the various sectors of the economy.",
        "PO7: Advance knowledge in various regulatory frameworks in taxation, law, governance, accountancy and finance, knowledge sharing through sessions by experts and practitioners"
      ] },
    ],
    cta: { label: "Download CO'S", url: coPdf },
  },

  features: {
    title: "Features",
    heading: "Features of the Program",
    groups: [
      {
        "heading": "Salient Features",
        "items": [
          "An industry integrated and sector specialised MBA degree that prepares you for the best managerial careers in the banking and financial services sector.",
          "Undergo intensive learning to earn the certifications from various partners.",
          "Gain proficiency in using industry tools such as Tally , finacle through hands on training.",
          "An industry driven learning ecosystem to get India accelerated on the journey to building skills and capabilities in Finance.",
          "Gain advanced professional skills training for Bankers in business analytics and financial modelling using Excel.",
          "Experience a pedagogy that includes case-based learning, branch simulation, and social immersion projects.",
          "Attain Sandip University Alumni Status and be a part of the network of future leaders in the banking and financial services sector.",
          "100% Placement Assistance"
        ]
      }
    ],
  },

  whyMba: {
    title: "Why MBA",
    heading: "Why Sandip University MBA (Banking and Financial Services)?",
    items: [
      "UGC approved degree.",
      "Strong product portfolio.",
      "Industry partner integration.",
      "Curriculum, aligned with Certifications.",
      "Technology specialist with domain understanding.",
      "Job-focused learning path.",
      "Recognised industry tools."
    ],
    groups: [
      { heading: "Why Sandip University?", items: [
        "Modern Gurukul – Learning Through Living",
        "Consistently Ranked among top MBA Institute in India",
        "Opportunity to work with startups or to start own venture, in campus)",
        "Go Aboard program (Internship / Semester Exchange / Summer & Cultural Exchange)",
        "Excellent Placement Record",
        "Scholarship / Financial Aid",
        "Top-notch Inspiring Faculty from Industry and Academia",
        "Extensive Alumni Network",
        "Supportive Mentors",
        "Excellent Industry Collaboration",
        "Live and Innovative Project (Under the supervision of Industry experts and academic guide)"
      ] },
    ],
  },

  careers: {
    title: "Careers",
    heading: "Careers From Around the Globe",
    body: "Private Sector Bank Insurance Companies & Consultancies Finance Institutions Government Department",
  },

  eligibility: {
    title: "Eligibility",
    heading: "Eligibility Criteria",
    groups: [
      { heading: "Duration", items: ["24 months", "2200+ hours of learning (65% hands-on practical & projects + 35% theory)."] },
      { heading: "Eligibility", body: "Eligibility: Minimum of 55% in UG Degree from any dicipline Or Students should appear in CAT / XAT / MAT Or Any state CET Or Have to score \"Sandip University Management Apptitude Test (SU - MAT)\"" },
      { heading: "Pedagogy", body: "Management education is imparted through a thoughtfully balanced mix of teaching pedagogy. Faculty members strive to make the classes interactive so that students can correlate the theories with practical examples for better understanding." },
    ],
  },

  fees: {
    heading: "Fee Structure",
    programmes: [
      {
        group: "School of Commerce & Management Sciences (PG)",
        title: "MBA (Banking and Financial Services)",
        facts: [
          { label: "Semesters", value: "4" },
          { label: "Years", value: "2" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 2,65,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000/-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 2,75,000/-" },
        eligibility: ["Minimum of 55% in UG Degree from any dicipline Or Students should appear in CAT / XAT / MAT Or Any state CET Or Have to score \"Sandip University Management Apptitude Test (SU - MAT)\""],
      },
    ],
    itemsHeading: "Note:",
    items: bbaFm.fees.items,
  },
};
