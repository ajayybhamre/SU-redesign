// Course-specific content for: /pharma/m-pharm-pharmacology
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/m-pharm-pharmacology (not /public).
import courseStructure from "../../../../assets/pdfs/m-pharm-pharmacology/course-structure.pdf";
import { labs, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About M.Pharm (Pharmacology)",
    "body": [
      "Master of Pharmacy (M.Pharm) is a two-year postgraduate degree program spanning four semesters with specialisation in Pharmacology. This program focuses on the study of drug action and toxicology with reference to the human body. Students learn about cellular and molecular pharmacology, pharmacovigilance, clinical research, and experimental pharmacology as a part of the curriculum of this program.",
      "As one of the best M.Pharm Pharmacology colleges in Nashik, Sandip University’s School of Pharmaceutical Sciences (SOPS) offers this program to eligible candidates who wish to pursue a specialised career in pharmacology. The University’s 300+ acre campus is the perfect hub for a high-tech educational experience through smart classrooms and high-tech labs.",
      "Students at Sandip University develop industry-relevant knowledge and skills pertaining to pharmacology. Every effort is made to ensure that students transform into employable professionals with real-world industry exposure. Compulsory internships and other activities like industry visits, seminars, and guest lectures prepare students for a thriving future in the pharma industry upon graduation.",
      "Launch a career that thrives in the global pharma sector at Sandip University!"
    ]
  },

  courseStructure: {
    heading: "Course Structure",
    links: [{ label: "M.Pharm (Pharmacology) - Course Structure", url: courseStructure }],
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "SCHOOL OF PHARMACEUTICAL SCIENCE (PG)",
        "title": "M.Pharm (Pharmacology)",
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
    "heading": "Career Opportunities in M.Pharm (Pharmacology)",
    "cards": [
      {
        "title": "Toxicologist",
        "description": "A toxicologist is tasked with analysing the impact of chemicals and drugs on human beings to determine whether they are safe for consumption."
      },
      {
        "title": "Clinical Research Associate (CRA)",
        "description": "A Clinical Research Associate oversees clinical trials in a controlled environment, monitors patient safety during the trial, and complies with relevant safety regulations."
      },
      {
        "title": "Pharmacovigilance Officer",
        "description": "Pharmacovigilance officers are tasked with monitoring drug trials, recording adverse drug reactions, and prescribing remedies for drug safety."
      },
      {
        "title": "Drug Inspector",
        "description": "A drug inspector is employed by government bodies to examine manufactured drugs and ensure that they meet safety standards while also complying with government regulations."
      }
    ]
  },
};
