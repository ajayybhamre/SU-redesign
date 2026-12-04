// Course-specific content for: /management/mba-human-resource-management
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site.
// Curriculum and PO/PSO (+ their PDFs) are the same MBA documents used by MBA Marketing Management and are reused from there.
// Labs and the fee note are shared with BBA Financial Management (bba-financial-management.js).
import bbaFm from "./bba-financial-management.js";
import mbaMarketing from "./mba-marketing-management.js";

export default {
  overview: {
    "heading": "MBA in HR Management in Nashik",
    "body": [
      "MBA in Human Resource Management is a two-year full-time degree course offered by Sandip University. The curriculum is designed to develop the knowledge and skills to work as an industry expert. Hence, HR careers after an MBA bring one of the best opportunities for you.",
      "As one of the best MBA HR colleges in Maharashtra, our curriculum is designed to equip students with competencies that will help them excel in the field. Please get in touch with us to enroll for human resource development courses."
    ],
    "itemsHeading": "Why Choose an MBA in HR Management, Nashik?",
    "items": [
      "Specialised Learning – The program provides in-depth knowledge and aptitudes for human resource management. Certified and educated professionals have the power to tackle intricate challenges effortlessly.",
      "Career Evolutions – human resource professionals with MBA certifications have a better opportunity as they get placements at managerial positions.",
      "Reasonable Earning Opportunities – MBA postgraduates receive higher salaries and benefits when compared because they have a better understanding and skill compared to undergraduates.",
      "Networking Opportunities – Master in Business Administration is a professional course where they have the opportunity to build a network with industry professionals, experts, and alumni."
    ],
    "cardsHeading": "Why Choose Sandip University for MBA in HR Management?",
    "cards": [
      "Guaranteed Placement",
      "Experienced Faculty",
      "Hi-tech Classrooms",
      "Laboratories with the Latest Machines"
    ]
  },

  curriculum: mbaMarketing.curriculum,

  outcomes: mbaMarketing.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [[
      {
        "title": "MBA With Specialization in (Human Resource Management)",
        "facts": [
          {
            "label": "Semesters",
            "value": "4"
          },
          {
            "label": "Years",
            "value": "2"
          },
          {
            "label": "Mode",
            "value": "Sem"
          }
        ],
        "fees": [
          {
            "label": "Academic Fees Per Year (INR)",
            "value": "Rs 1,25,000/-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs 10,000/-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs 1,35,000/-"
        },
        "eligibility": [
          "Passed Bachelor Degree of minimum 3 years duration Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination."
        ]
      }
    ]],
    itemsHeading: "Note:",
    items: bbaFm.fees.items,
  },

  labs: bbaFm.labs,

  career: {
    heading: "Career Opportunities in MBA (Human Resource Management)",
    cards: [
      {
        "title": "Human Resource Generalist",
        "description": "Human Resources Generalists perform the day-to-day operations of the Human Resources (HR) department, including hiring and interviewing employees, managing payroll, benefits, and vacations, and enforcing company policies and practices."
      },
      {
        "title": "Compensation Manager",
        "description": "Compensation managers are responsible for leading the compensation function of the company's staff department. Compensation managers plan, develop and implement new and revised compensation programs, policies and procedures in alignment with company goals and competitive practices."
      },
      {
        "title": "Employee Relations Manager",
        "description": "As an integral part of the human resources department, the employee relations manager is responsible for building, nurturing and supporting employee relationships, engagement and communication within the organization."
      },
      {
        "title": "Human Resource Manager",
        "description": "HR administrators are responsible for overseeing the administrative functions of their organization."
      }
    ],
  },
};
