// Course-specific content for: /pharma/m-pharm-pharmaceutical-quality-assurance
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/m-pharm-pharmaceutical-quality-assurance (not /public).
import courseStructure from "../../../../assets/pdfs/m-pharm-pharmaceutical-quality-assurance/course-structure.pdf";
import { labs, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About M.Pharm Pharmaceutical Quality Assurance",
    "body": [
      "Sandip University’s M.Pharm in Quality Assurance is a research-oriented and industry-synced two-year postgraduate degree program. The program is divided into four semesters, with each semester dedicated to diverse topics related to pharmaceutical quality assurance.",
      "The scope for pharmaceutical quality assurance is vast as there is a need for competent professionals in the fields of medicine, cosmetics, food and beverage, medical services, etc. Hence, this program at Sandip University is designed to provide students with the right educational background and skills in this field.",
      "As one of the top M.Pharm Pharmaceutical Quality Assurance colleges in Nashik, the course curriculum of this course focuses on research in medical and cosmetic science. The six sigma standards of the food and beverage industry also make up a huge part of the curriculum for this program. There are many career opportunities in this field as more and more customers are expecting quality over quantity regarding the products they consume.",
      "Students will have the skills and knowledge to become competent professionals in this industry and ensure that customers are not being provided with substandard or toxic products. These professionals will be the gatekeepers of the quality and high standards in the industry in various fields."
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "M.Pharm Pharmaceutical Quality Assurance - Course Structure", url: courseStructure }],
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "SCHOOL OF PHARMACEUTICAL SCIENCE (PG)",
        "title": "M.Pharm Pharmaceutical Quality Assurance",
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
            "value": "Rs 1,20,000/-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs 10,000 /-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs 1,30,000/-"
        },
        "eligibility": [
          "B.Pharm passed from Indian university from an institution approved by Pharmacy Council of India and has scored not less than 55% of the maximum marks. (Aggregate of 4 years of B.Pharm.)"
        ]
      }
    ],
    ...feeNotes,
  },

  labs,

  career: {
    "heading": "Career Opportunities in M.Pharm Pharmaceutical Quality Assurance",
    "cards": [
      {
        "title": "Quality Inspector",
        "description": "Quality inspectors are tasked with collecting samples from production sites, analysing the sample, and providing accurate results to ensure that the quality benchmarks are being followed by a company."
      },
      {
        "title": "Quality Specialist",
        "description": "Quality specialists are responsible for analysing existing products and suggesting possible improvements with regards to the six sigma standards and the overall quality of the products."
      },
      {
        "title": "Pharmacy Consultant",
        "description": "A pharmacy consultant is someone who consults with clients and shares their findings regarding the pharmaceutical quality of products or services rendered by a particular brand."
      },
      {
        "title": "Professor",
        "description": "Professionals holding this qualification can be employed as professors in leading pharmaceutical colleges to teach at the undergraduate or postgraduate level."
      }
    ]
  },
};
