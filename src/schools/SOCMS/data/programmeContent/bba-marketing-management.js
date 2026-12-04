// Course-specific content for: /management/bba-marketing-management
// (BBA is offered only through its specialisations, so there is no separate "BBA" page.)
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. The course-structure PDF lives in src/assets/pdfs/bba-marketing-management (not /public).
// Labs, PO/PSO (+ their PDF), the fee note and Achievements are shared with BBA Financial Management
// (bba-financial-management.js) and reused from there.
import bbaFm from "./bba-financial-management.js";
import courseStructure from "../../../../assets/pdfs/bba-marketing-management/course-structure.pdf";

export default {
  overview: {
    "heading": "BBA in Marketing Management",
    "body": [
      "Bachelor’s in Business Administration (BBA) is a 3-year UG course, and the syllabus is divided into 6 sessions. Sandip University offers a specialisation course for BBA in Marketing Management. After you clear your 10+2 from any recognised board, you are qualified for this undergraduate course.",
      "Our marketing management curriculum is created by industry professionals so that we can propose state-of-the-art education to our learners. Thus, if you desire to make a career in marketing after BBA, rest assured, you will receive 100% placement assistance from Sandip University.",
      "Sandip University is the best BBA College in Nashik for marketing. A name you can rely upon for your graduation in the BBA program. If you need further information or admission details from us, set up a consultation for better communication and understanding."
    ],
    "itemsHeading": "Why Choose Sandip University for a BBA in Marketing Management?",
    "items": [
      "Best Faculty – Sandip University has the best faculty for BBA courses in Nashik to ensure our students receive excellent guidance that will help shape their careers in the desired way.",
      "Aesthetically Clean and Green Campus – Students can study better when the surroundings are clean and peaceful; it allows them to concentrate better.",
      "Placement Assistance – We value your investment of time and money. Thus, we ensure to assist each student so they get a suitable placement in one of the leading MNCs.",
      "Mandatory Internship – Internships are necessary to prepare students to face interviews and develop problem-solving abilities. Teachers equip you with additional knowledge during these sessions."
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "BBA Marketing Management - Course Structure", url: courseStructure }],
  },

  outcomes: bbaFm.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "BBA With Specialisation in (Marketing Management)",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs 70,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000/-" },
        ],
        total: { label: "Fees Per Year", value: "Rs 80,000/-" },
        eligibility: bbaFm.fees.programmes[0].eligibility,
      },
    ],
    itemsHeading: "Note:",
    items: bbaFm.fees.items,
  },

  labs: bbaFm.labs,

  achievements: bbaFm.achievements, // same toppers tables as BBA Financial Management

  career: {
    heading: "Career Opportunities in BBA Marketing Management",
    cards: [
      {
        "title": "Marketing Executive",
        "description": "As a marketing manager, one needs to build awareness and develop brands to sell. Communicate with target groups to build and develop customer relationships.his role also includes assisting with marketing plans, advertising, direct marketing and campaigns."
      },
      {
        "title": "Brand Manager",
        "description": "The brand manager's role is to formulate the company's branding strategy. Brand managers oversee a wide range of business functions, including branding, communication channels, product development, online and offline advertising, and market research."
      },
      {
        "title": "Marketing Research Analyst",
        "description": "Market research analysts are responsible for gathering customer preferences and demographic data to assist customers in the decision-making process related to product design, pricing, and promotion."
      },
      {
        "title": "Product Manager",
        "description": "Product managers are responsible for product planning and execution throughout the product life cycle."
      }
    ],
  },
};
