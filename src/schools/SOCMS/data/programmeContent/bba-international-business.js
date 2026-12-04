// Course-specific content for: /management/bba-international-business
// (BBA is offered only through its specialisations, so there is no separate "BBA" page.)
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. The course-structure PDF lives in src/assets/pdfs/bba-international-business (not /public).
// Labs, PO/PSO (+ their PDF), the fee note and Achievements are shared with BBA Financial Management
// (bba-financial-management.js) and reused from there.
import bbaFm from "./bba-financial-management.js";
import courseStructure from "../../../../assets/pdfs/bba-international-business/course-structure.pdf";

export default {
  overview: {
    "heading": "BBA in International Business",
    "body": [
      "A BBA in international business is a 3-year undergraduate degree program that covers core business principles such as finance, marketing, global trade, and cross-cultural management to ensure students are prepared for the international market.",
      "Sandip University offers a full-time course designed to equip students with proper and developed business insights so that they have decision-making skills and critical thinking. Moreover, we are evolving as per the industry requirements that help us produce well-groomed professionals.",
      "So, students of Sandip University can make a global business career after BBA. Feel free to reach out to us for any query or doubts."
    ],
    "itemsHeading": "What Makes Sandip University Your First Choice?",
    "items": [
      "Top-class Infrastructure: Sandip University offers a comfortable and convenient environment at the University for your Graduation Course.",
      "Vibrant Campus Life: A dynamic campus life signifies an engaging environment that allows connecting, growing, and exploring while studying, which makes them responsible by focusing on personal development.",
      "Global Exposure: A BBA in international business means students must be aware of global standards and intercultural competencies that will help them perform better.",
      "Placement Opportunities: Sandip University assists with campus recruitment, so you get the opportunity to work in leading multinational companies."
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "BBA International Business - Course Structure", url: courseStructure }],
  },

  outcomes: bbaFm.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "BBA With Specialisation in (International Business)",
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
    heading: "Career Opportunities in B.B.A. International Business",
    cards: [
      {
        "title": "Global Business Manager",
        "description": "A Global Business Manager is responsible for overseeing the day-to-day operations of an organisation's international offices, subsidiaries, or departments. They often play a key role in the development and execution of strategies that help businesses expand into new markets or increase their presence in existing markets."
      },
      {
        "title": "International Logistics Manager",
        "description": "A logistics manager oversees the movement, distribution, and storage of consumables and materials within a company. They are responsible for planning routes, analysing budgets, and processing shipments."
      },
      {
        "title": "International Brand Manager",
        "description": "A brand manager is a professional responsible for ensuring that a company's products, services, and product lines resonate with current or potential customers"
      },
      {
        "title": "Export Manager",
        "description": "An export managers role includes planning, coordinating, distributing or transporting products or services to customers. An export manager job falls into the broader sales manager career category, so a sales background is ideal."
      }
    ],
  },
};
