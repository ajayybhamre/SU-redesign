// Course-specific content for: /management/mba/index.php (Business Analytics)
// The main site shows MBA (Business Analytics) and MBA (Banking and Financial Services) together; here each has its own page.
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/new-age-mba-business-analytics (not /public).
// The fee note is shared with BBA Financial Management (bba-financial-management.js).
import bbaFm from "./bba-financial-management.js";
import curriculumPdf from "../../../../assets/pdfs/new-age-mba-business-analytics/course-structure.pdf";

export default {
  aboutUs: {
    title: "About Us",
    heading: "MBA (Business Analytics)",
    body: [
      "NEW AGE MBA in Business Analytics introduced by the Sandip University’s School of Commerce and Management Science helps the student to master the business powered by analytics. Sandip University is one of the Top Business Analytics Colleges in Nashik, and endeavours to prepare leaders of the future with an aim at advancing management knowledge.",
      "The curriculum for MBA in Business Analytics has been designed in consultation with experts from the industry and includes all three parts of the analytics Viz. Descriptive, Prescriptive and Predictive which have been developed amongst different courses and blended with appropriate tools and data management techniques like optimisation computer simulation decision analysis statistics predictive modelling data mining and visualisation applied probabilistic modelling artificial intelligence and applications in finance marketing supply chain information systems and economics using these tools.",
      "Pursuing this program from one of the Best Colleges for MBA in Business Analytics involves innovative learning techniques like case-based learning, experiential learning, supplementary learning, industry learning and mentorship based learning. The programme content is created by industry experts and is delivered by the best of industry practitioners and faculty across the globe with relevant background in the domain.",
      "Sandip University offers a leading Business Analytics MBA programs in Nashik with a compulsory internship to help you gain valuable work experience, explore a career path, give you an edge in the job market, develop a network with professionals in the field, and allow you to test specific techniques learned in the classroom before entering the working world."
    ],
  },

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "MBA (Business Analytics) - Curriculum", url: curriculumPdf }],
  },

  outcomes: {
    title: "PSO",
    heading: "MBA Business Analytics",
    groups: [
      { heading: "Program Specific Outcomes (PSO)", items: [
        "PSO1: Ability to employ commerce skills to enhance coordination and ensure effective organizational functioning.",
        "PSO2: Ability to use knowledge gained for solving commerce & business problems."
      ] },
      { heading: "Program Specific Outcomes (PO's)", items: [
        "PO1: Integrate the Knowledge and Skills and identify appropriate data analytic techniques to address business problems.",
        "PO2: Apply data analytic techniques to solve problems in a variety of business contexts.",
        "PO3: Design data models and present data to communicate information to business stakeholders using multiple forms of communication.",
        "PO4: Recommend business solutions for various business domains by utilizing research (findings) and analytical skills.",
        "PO5: Apply business analytics and business intelligence tools as a business process to support evidence-based decision-making.",
        "PO6: Apply interpersonal, teambuilding, and leadership skills when participating in diverse environments.",
        "PO7: Communicate the results of technical analysis to non-technical audiences.",
        "PO8: Adhere to ethical and legal guidelines to ensure data security, integrity, and confidentiality when presenting analytical information."
      ] },
    ],
    // "Download CO'S": the CO/PO PDF for this programme was not supplied (only a text copy), so there is no button yet.
  },

  features: {
    title: "Features",
    heading: "Features of the Program",
    groups: [
      {
        "heading": "Programme Outcomes",
        "items": [
          "To have a strategic understanding of business analytics and be able to take into account the relationships between this discipline and other areas of businessto make holistic judgments when analyzing business situations.",
          "To demonstrate critical thinking skills, making the intellectual connection between quantitative and qualitative tools, theories and context to properly and effectively solve problems and make decisions, as well as develop new and innovative business opportunities to strategically navigate the complex demands of the current and dynamic national and international business environments.",
          "To demonstrate ethical reasoning skills, understand social, civic, and professional responsibilities and aspire to add value to society."
        ]
      }
    ],
  },

  whyMba: {
    title: "Why MBA",
    heading: "Why Sandip University MBA (Business Analytics)?",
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
        title: "MBA (Business Analytics)",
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
