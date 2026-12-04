// Course-specific content for: /pharma/m-pharm-pharmaceutics
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/m-pharm-pharmaceutics (not /public).
import courseStructure from "../../../../assets/pdfs/m-pharm-pharmaceutics/course-structure.pdf";
import { labs, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About M.Pharm (Pharmaceutics)",
    "body": [
      "Master of Pharmacy (M.Pharm) is a two-year postgraduate degree program with specialisation in pharmaceutics. This program focuses on formulation of advanced drugs and their impact on biological systems. Students also study about drug dosage and drug manufacturing technology through this program.",
      "As one of the best M.Pharm Pharmaceutics colleges in Nashik, Sandip University’s School of Pharmaceutical Sciences (SOPS) is a path-breaking hub of futuristic pharma education. Students are trained in smart classrooms and high-tech labs for advanced career opportunities. The course curriculum is research-focused, paving the way for a smooth transition from campus to industry.",
      "Students at Sandip University are trained by top-tier faculty holding qualifications and work experience from leading pharma institutions. Every effort is made to boost students’ technical and soft skills through workshops, seminars, compulsory internships, industry exposure, and other extracurricular activities. Upon graduation, students gain placement opportunities with leading pharma companies through campus placements.",
      "Takethe next step towards a dynamic career in pharmacy with Sandip University!"
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "M.Pharm (Pharmaceutics) - Course Structure", url: courseStructure }],
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "SCHOOL OF PHARMACEUTICAL SCIENCE (PG)",
        "title": "M.Pharm (Pharmaceutics)",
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
          "B.Pharm passed from Indian university from an institution approved by Pharmacy Council of India and has scored not less than 55% of the maximum marks. (Aggregate of 4 years of B.Pharm)"
        ]
      }
    ],
    ...feeNotes,
  },

  labs,

  career: {
    "heading": "Career Opportunities in M.Pharm (Pharmaceutics)",
    "cards": [
      {
        "title": "Formulation Scientist",
        "description": "Formulations scientists are tasked with formulating new drugs in the form of tablets or injectables through research and development to treat diseases."
      },
      {
        "title": "Quality Control/Assurance Officer",
        "description": "Quality Control Officers are responsible for ensuring that all final pharmaceutical products meet the highest quality and safety standard desirable for human consumption."
      },
      {
        "title": "Research Specialist",
        "description": "A research specialist is responsible for formulating new medicines and drugs, innovating existing pharmaceutical products, and developing advanced drug delivery systems."
      },
      {
        "title": "Production Manager",
        "description": "A production manager oversees the large-scale production of pharmaceutical products while upholding Good Manufacturing Practice (GMP) standards during production."
      }
    ]
  },
};
