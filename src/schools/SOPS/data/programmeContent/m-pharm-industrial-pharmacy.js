// Course-specific content for: /pharma/m-pharm-industrial-pharmacy
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/m-pharm-industrial-pharmacy (not /public).
import courseStructure from "../../../../assets/pdfs/m-pharm-industrial-pharmacy/course-structure.pdf";
import { labs, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About M.Pharm Industrial Pharmacy",
    "body": [
      "M.Pharm program is a postgraduate program, which extend over a period of four semesters (two academic years). M.Pharm in Industrial pharmacy is a discipline which includes manufacturing, development, marketing and distribution of drug products including quality assurance of these activities. M.Pharm in Quality assurance (QA) includes creating and performing tests, identifying errors, and providing feedback to verify that a final product meets a company's quality requirements. After learning these subjects, students can make a promising career.",
      "Sandip University has dedicated labs for pharmaceutical students to help them hone their skills. Salient features are state-of-the-art well equipped laboratories, computer center with 24 hours internet facility, class rooms with LCD projectors, library facility rich with technical/ nontechnical literature. A programme particularly intended to create professionals who will make an evidence in the pharmaceutical industry by assuring the quality of the pharmaceutical product. The future scope for postgraduates with M.Pharm is promising, with diverse opportunities in the pharmaceutical industry and related sectors."
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "M.Pharm Industrial Pharmacy - Course Structure", url: courseStructure }],
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "SCHOOL OF PHARMACEUTICAL SCIENCE (PG)",
        "title": "M.Pharm Industrial Pharmacy",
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
          "B. Pharm passed from Indian university from an institution approved by Pharmacy Council of India and has scored not less than 55% of the maximum marks. (Aggregate of 4 years of B. Pharm.)"
        ]
      }
    ],
    ...feeNotes,
  },

  labs,

  career: {
    "heading": "Career Opportunities in M.Pharm Industrial Pharmacy",
    "cards": [
      {
        "title": "Senior Pharmacist",
        "description": "A senior pharmacist is a professional who checks and dispenses medicines and medical equipment to patients. They also source medicines and more from suppliers based on the inventory in the pharmacy."
      },
      {
        "title": "Regional Distribution Manager",
        "description": "A regional distribution manager is tasked with overseeing the production, packaging, and distribution of medical products within a particular region while enhancing the growth of distribution in the region"
      },
      {
        "title": "Regional Training Manager",
        "description": "A regional training manager is responsible for developing, executing, and monitoring training programs that enhance the performance of pharmaceutical personnel in different branches of industrial pharmacy."
      },
      {
        "title": "Professor",
        "description": "A professor can teach at the undergraduate or postgraduate level and train the next generation of professionals to carve a niche for themselves in the pharmaceutical industry."
      }
    ]
  },
};
