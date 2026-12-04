// Course-specific content for: /management/bba-digital-marketing
// (BBA is offered only through its specialisations, so there is no separate "BBA" page.)
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. The course-structure PDF lives in src/assets/pdfs/bba-digital-marketing (not /public).
// Labs, PO/PSO (+ their PDF), the fee note are shared with BBA Financial Management
// (bba-financial-management.js) and reused from there.
import bbaFm from "./bba-financial-management.js";
import courseStructure from "../../../../assets/pdfs/bba-digital-marketing/course-structure.pdf";

export default {
  overview: {
    "heading": "BBA in Digital Marketing",
    "body": [
      "Sandip University is a renowned BBA digital marketing college in Nashik, Maharashtra. We offer a 3-year full-time BBA in Digital Marketing program. Our objective is to prepare our students for a technology-driven industry where they can adapt to the diverse working conditions at the global level.",
      "So, if you are passionate about digital marketing, get admission to Sandip University for your bachelor's course."
    ],
    "itemsHeading": "Why Is Sandip University The Best For BBA In Digital Marketing?",
    "items": [
      "Preparing You for the Dynamic Industry : The digital marketing industry is rapidly growing. Sandip University ensures producing trained and skilled digital marketers who are industry-ready by the time the course is complete.",
      "Admirable Work: Sandip University graduates contribute to business growth and help businesses by associating with their target consumers.",
      "Career Guidance from Specialists : We know the varying interests of our students. Therefore, our faculty offers personalised guidance to each student for interviews and in selecting the industry depending on their excellence.",
      "Practical Classes for Skill Development : When you are preparing for a career in digital marketing after 12th, we know the importance of practical classes and ensure adequate sessions so you have confidence and a complete grip on the work you need to do."
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "BBA Digital Marketing - Course Structure", url: courseStructure }],
  },

  outcomes: bbaFm.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "BBA (Digital Marketing)",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs 1,05,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs 10,000/-" },
        ],
        total: { label: "Fees Per Year", value: "Rs 1,15,000/-" },
        eligibility: bbaFm.fees.programmes[0].eligibility,
      },
    ],
    itemsHeading: "Note:",
    items: bbaFm.fees.items,
  },

  labs: bbaFm.labs,

  career: {
    heading: "Career Opportunities in BBA (Digital Marketing)",
    cards: [
      {
        "title": "Digital Marketing Manager",
        "description": "Digital Marketing Managers are professionals who develop strategies and implement digital marketing campaigns to obtain organisational goals."
      },
      {
        "title": "Social Media Manager",
        "description": "Social Media Manager of an organisation manages the online presence by devising strategies to enhance engagement on social media platforms."
      },
      {
        "title": "Content Marketer",
        "description": "A content marketer is responsible for creating blogs, business articles, informative videos, and other relevant content to help a business market their goods and services to a digital audience."
      },
      {
        "title": "SEO Expert",
        "description": "An SEO expert is someone who improves an organisation’s digital reach by optimising the search engine to make their business accessible and visible to customers in the digital space."
      }
    ],
  },
};
