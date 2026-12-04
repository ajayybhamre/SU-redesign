// Course-specific content for: /management/bba-financial-management
// (BBA is offered only through its specialisations, so there is no separate "BBA" page.)
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/bba-financial-management (not /public).
import courseStructure from "../../../../assets/pdfs/bba-financial-management/course-structure.pdf";
import poPso from "../../../../assets/pdfs/bba-financial-management/po-pso-bba.pdf";
import lab1 from "../../../../assets/images/socms/labs/lab-1.jpg";
import lab2 from "../../../../assets/images/socms/labs/lab-2.jpg";
import lab3 from "../../../../assets/images/socms/labs/lab-3.jpg";
import lab4 from "../../../../assets/images/socms/labs/lab-4.jpg";
import lab5 from "../../../../assets/images/socms/labs/lab-5.jpg";
import lab6 from "../../../../assets/images/socms/labs/lab-6.jpg";
import lab7 from "../../../../assets/images/socms/labs/lab-7.jpg";
import lab8 from "../../../../assets/images/socms/labs/lab-8.jpg";
import lab9 from "../../../../assets/images/socms/labs/lab-9.jpg";

const achievementColumns = [
  "Sr No.",
  "PRN",
  "Name",
  "Stream Name",
  "Semester",
  "Division",
  "CGPA"
];

export default {
  overview: {
    heading: "BBA in Financial Management: Top College in Nashik",
    body: [
  "The Bachelor of Business Administration is a three-year undergraduate course divided into 6 semesters. Sandip University’s BBA in financial management syllabus is meticulously organised to teach students about basic and advanced-level concepts.",
  "Sandip University helps make a career in financial management by facilitating a dynamic learning atmosphere focused on innovation, distinction, experiential learning, analysis and employability, to ensure optimum growth and opportunity for the students.  So, if you are looking for top BBA colleges in Nashik, feel free to connect with us."
],
    itemsHeading: "Why Choose Us for the BBA Financial Management Program?",
    items: [
  "Follows the national education policy (NEP)",
  "A compulsory internship for every student",
  "Guaranteed hands-on-training",
  "Industry visits",
  "Certification programs",
  "Experienced and certified faculty members",
  "Guaranteed placements"
],
    cardsHeading: "BBA in Financial Management and Program Objectives:",
    cards: [
  "Develop excellent communication, decision-making and entrepreneurial skills",
  "Guidance to work in private and government sector firms",
  "Train students to resolve technology-driven challenges",
  "Motivate and encourage students to study higher level",
  "Skill to identify and design suitable solutions for finance management",
  "Ability to understand the international business environment"
],
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "BBA Financial Management - Course Structure", url: courseStructure }],
  },

  outcomes: {
    title: "PO, PSO",
    heading: "PO,PSO",
    groups: [
      { heading: "Program Specific Outcomes (PSO's)", items: [
  "PSO1: Ability to employ commerce skills to enhance coordination and ensure effective organizational functioning.",
  "PSO2: Ability to use knowledge gained for solving commerce & business problems."
] },
      { heading: "Programme Outcome (PO's)", items: [
  "PO1: Ability to employ managerial skills to enhance coordination and ensure effective organizational functioning.",
  "PO2: Ability to use knowledge gained for solving business problems."
] },
    ],
    cta: { label: "Download CO'S", url: poPso },
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "BBA With Specialisation in (Financial Management)",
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
        eligibility: [
          "Passed 10+2 or equivalent course in any discipline from recognised Board/ Council/ University with minimum 45% marks for general (open) category and 40% marks for reserved category",
        ],
      },
    ],
    itemsHeading: "Note:",
    items: [
  "Admission Form and Prospectus Rs. 1000/- (One Time).",
  "Caution Money Rs. 1000/-",
  "Hostel Fees Rs. 1,10,000/- per annum + 5000 (Deposit Rs 5, 000 at the time of Admission only on refundable basis) Minimum 4 Occupancy",
  "Transportation Fees as applicable based on Route and Pick Up Point.",
  "Uniform Cost Rs. 6000/-"
],
  },

  labs: {
    heading: "Labs & Classroom",
    images: [lab1, lab2, lab3, lab4, lab5, lab6, lab7, lab8, lab9].map((image) => ({ alt: "SOCMS Labs & Classrooms", image })),
  },

  achievements: {
    heading: "Achievements",
    tables: [
      { heading: "SOCMS Year 2018-2019", columns: achievementColumns, rows: [
  [
    "1",
    "180102011046",
    "Kulkarni Meghan Vishwambhar",
    "Bachelor of Business Administration",
    "2",
    "A",
    "8.826"
  ],
  [
    "2",
    "180102011022",
    "Chaudhari Tushar Chandrakant",
    "Bachelor of Business Administration",
    "2",
    "A",
    "8.782"
  ],
  [
    "3",
    "180102011055",
    "Wankhede Shubham Rajendra",
    "Bachelor of Business Administration",
    "2",
    "A",
    "8.782"
  ]
] },
      { columns: achievementColumns, rows: [
  [
    "1",
    "180102011110",
    "Viramgama Rupin Kishorbhai",
    "Bachelor of Business Administration",
    "2",
    "B",
    "8.021"
  ],
  [
    "2",
    "180102011086",
    "Sunil Kumar",
    "Bachelor of Business Administration",
    "2",
    "B",
    "7.954"
  ],
  [
    "3",
    "180102011073",
    "Amritkumar Krishankumar Beniwal",
    "Bachelor of Business Administration",
    "2",
    "B",
    "7.847"
  ]
] },
      { columns: achievementColumns, rows: [
  [
    "1",
    "170102011019",
    "Rahul Bharatkumar Panjabi",
    "Bachelor of Business Administration",
    "4",
    "A",
    "8.702"
  ],
  [
    "2",
    "170102011059",
    "Kundan Ramesh Jadhav",
    "Bachelor of Business Administration",
    "4",
    "A",
    "8.106"
  ],
  [
    "3",
    "170102011036",
    "Divya Sameer Naik",
    "Bachelor of Business Administration",
    "4",
    "A",
    "7.968"
  ]
] },
    ],
  },

  career: {
    heading: "Career Opportunities in BBA Financial Management",
    cards: [
  {
    "title": "Financial Manager/Analyst",
    "description": "Financial managers prepare financial reports, make direct investments, and develop plans and strategies for the long-term financial benefits of a business or organisation. Ability to work in hotels, banks and insurance companies and work closely with management"
  },
  {
    "title": "Credit Analyst",
    "description": "A credit analyst's primary job is to assess the creditworthiness of individuals or businesses. The analyst collects a variety of financial information from clients such as earnings and past repayment history to assess ability to meet financial obligations."
  },
  {
    "title": "Accounting Manager",
    "description": "Accounting managers oversee the functions of the accounting department with a focus on timely and accurate delivery of financial statements and reports. Accounting managers typically have multiple direct reports and work to distribute tasks evenly across the team."
  },
  {
    "title": "Risk and Insurance Manager",
    "description": "A risk manager oversees an organisation's comprehensive insurance and risk management program, assessing and identifying risks that may affect an organisation's reputation, safety, or financial performance."
  }
],
  },
};
