// Course-specific content for: /management/bba-human-resource-management
// (BBA is offered only through its specialisations, so there is no separate "BBA" page.)
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. The course-structure PDF lives in src/assets/pdfs/bba-human-resource-management (not /public).
// Labs, PO/PSO (+ their PDF), the fee note and Achievements are shared with BBA Financial Management
// (bba-financial-management.js) and reused from there.
import bbaFm from "./bba-financial-management.js";
import courseStructure from "../../../../assets/pdfs/bba-human-resource-management/course-structure.pdf";

export default {
  overview: {
    "heading": "BBA Human Resource Management",
    "body": [
      "BBA in Human Resource Management is an undergraduate three-year program that covers business fundamentals, administration principles, financial planning and policies, along with HR-specific topics. Sandip University is one of the respected names in Nashik for a Bachelor's in business administration course.",
      "With Sandip University, your career in human resource management will provide excellent career scope. So, do you have a question? Please feel free to ask us."
    ],
    "itemsHeading": "Why Study BBA in Human Resource Management with Sandip University:",
    "items": [
      "Updated Syllabus: Sandip University produces competent and efficient students who can excel at every level. So, our team of specialists organises the curriculum accordingly.",
      "Hands-On Training: You will learn the practical application of HR principles using various scenarios, such as case studies, performance management, real-world projects, and recruitment skills.",
      "Placement Assistance: Sandip University offers the best HR courses after 12th. in Nashik. We also assist you in getting placements in leading companies after graduation."
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "BBA Human Resource Management - Course Structure", url: courseStructure }],
  },

  outcomes: bbaFm.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "BBA With Specialisation in B.B.A. (Human Resource Management)",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 70,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000/-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 80,000/-" },
        eligibility: bbaFm.fees.programmes[0].eligibility,
      },
    ],
    itemsHeading: "Note:",
    items: bbaFm.fees.items,
  },

  labs: bbaFm.labs,

  achievements: bbaFm.achievements, // same toppers tables as BBA Financial Management

  career: {
    heading: "Career Opportunities in B.B.A. (Human Resource Management)",
    cards: [
      {
        "title": "HR Manager",
        "description": "A human resources manager oversees the recruitment process of a company or organisation, from hiring to interviewing to recruiting new employees. They help connect leaders with employees, build employer branding, improve employee engagement, and create strategic talent resource plans."
      },
      {
        "title": "Personnel Manager",
        "description": "Personnel managers are the people who manage, recruit, select, interview, and train applicants for vacancies. They screen applicants to ensure that the employee is suitable for the position. Personnel managers are also known as HR managers, benefits managers, training and development managers, and HR generalists."
      },
      {
        "title": "HR Consultant",
        "description": "HR consultants are an essential asset for your HR team. They are typically responsible for ensuring that the organisation's capital serves the company's best interests and advise on a variety of issues affecting the company's workforce."
      },
      {
        "title": "Public Relations (PR) Manager",
        "description": "A Public Relations Manager (PR Manager) is a media and public relations professional who is responsible for planning and directing the production of materials that maintain or enhance the public image of an employer or client."
      }
    ],
  },
};
