// Course-specific content for: /fashion-beauty/bsc-beauty-cosmetology
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/bsc-beauty-cosmetology (not /public).
import courseStructure from "../../../../assets/pdfs/bsc-beauty-cosmetology/course-structure.pdf";
import coPdf from "../../../../assets/pdfs/bsc-beauty-cosmetology/co.pdf";
import { labsCosmetology, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About B.Sc. (Bachelor of Science) in Cosmetic Science and Cosmetology",
    "body": [
      "The Cosmetic Science program is a three-semester-year, laboratory-based program that combines elements of art, science, and business used in the development of cosmetic and personal care products. Here you will learn the basics of cosmetic science as a sole Bachelor of Science. The Cosmetic Science Program in India focuses on product formulation and cosmetic manufacturing with hands-on experience in cosmetic manufacturing. After completing the second year and third year of study, the student receives a one-month industry-specific work semester.",
      "The program focuses on key topics such as formulation chemistry concepts, techniques for transforming raw materials into finished products, quality assessment, scale-up techniques, and regulatory considerations. It is conducted by a team of subject matter experts and the course is designed to teach subjects such as chemistry, biochemistry and microbiology that provide a scientific background. A comprehensive course in compounding and process engineering is also presented."
    ]
  },

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "B.Sc. Beauty Cosmetology - Course Structure", url: courseStructure }],
  },

  outcomes: {
    "heading": "PEO,PO,PSO,CO",
    "groups": [
      {
        "heading": "Program Educational Objective (PEOs)",
        "items": [
          "PEO 1: The Programme will provide awareness to students regarding various types of raw materials, its uses, applications, green process, formulations methods, manufacturing process, recent trends and waste management, etc.",
          "PEO 2: The curriculum has identified essential competencies in the respective areas for which holistic corporate and research based education will be provided to the students.",
          "PEO 3: An ability to analyses the professional and scientific knowledge to impact business and industrial developments on individuals, business and society.",
          "PEO 4: An ability to function effectively in teams and individually to accomplish a common goal."
        ]
      },
      {
        "heading": "Programme Outcome (POs)",
        "items": [
          "PO 1: Holistic Knowledge: Gain knowledge of the fundamental principles of cosmetic product and formulation designing to develop and deliver finished products.",
          "PO 2: Basic and discipline specific knowledge: Apply knowledge to incorporate basic raw materials for cosmetic manufacturing.",
          "PO 3: Development of Technical perquisites: Graduated students of the program will develop technical perquisites for cosmetics industry knowledge through active learning.",
          "PO 4: Modern Tools, Experimentation and Testing: Select and apply appropriate methods, procedures, resources, modern design- related computing tools, with an understanding of their limitations.",
          "PO 5: Subject specific knowledge: Graduate students will develop detailed knowledge about skin care, hair care, and personal care helps them to understand industry working.",
          "PO 6: Technocrat and Entrepreneurship Insight: Graduate students will develop detailed knowledge about skin care, hair care and personal care can help them to understand industry working.",
          "PO 7: Life-long Learning & Logical Thinking:  Pursue lifelong learning as a means of enhancing the knowledge and skills. Recognize the professional and personal responsibility of cosmetologist to the community.",
          "PO 8: New Trends Application and problem solving: Identify & analyze the constant change and new trends in cosmetic industry to overcome the problems in making trending formulation.",
          "PO 9: Knowledge and Responsibility:  Graduates of the program will have knowledge of professional, scientific and legal responsibility and will contribute to society through newest active research and its application.",
          "PO 10: Manufacturing and Formulation Knowledge:  Graduate students will develop detailed knowledge about colors used in cosmetics and helps them to understand color cosmetic manufacturing."
        ]
      },
      {
        "heading": "Programme Specific Outcome (PSO)",
        "items": [
          "PSO 1: Professional Skills: An ability to analyze, develop and test software projects as per user requirements.",
          "PSO 2: Problem-Solving Skills: The ability to apply standard practices and strategies to deliver a quality product for business success."
        ]
      }
    ],
    "cta": { label: "Download CO'S", url: coPdf }
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "School of Design(UG)",
        "title": "B.Sc. (Bachelor of Science) in Cosmetic Science and Cosmetology",
        "facts": [
          {
            "label": "Semesters",
            "value": "6"
          },
          {
            "label": "Years",
            "value": "3"
          },
          {
            "label": "Mode",
            "value": "Sem"
          },
          {
            "label": "No of Seats",
            "value": "30"
          }
        ],
        "fees": [
          {
            "label": "Academic Fees Per Year (INR)",
            "value": "Rs.75,000 /-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs.10,000 /-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs.85,000/-"
        },
        "eligibility": [
          "Passed 10+2 or equivalent course in any discipline from a recognised Board/ Council/ University with a minimum of 45% marks for the general (open) category and 40% marks for the reserved category.",
          "OR",
          "Passed 12th plus Diploma in Pharmacy from any institute."
        ]
      }
    ],
    "itemsHeading": "Note:",
    "items": feeNotes.items
  },

  labs: labsCosmetology,

  career: {
    "heading": "Career Opportunities in B.Sc (Bachelor of Science) in Cosmetic Science and Cosmetology",
    "cards": [
      {
        "title": "Cosmetic Formulation Scientist",
        "description": "Work on developing skincare, haircare, makeup, and personal care products by selecting ingredients, creating formulations, and improving product performance."
      },
      {
        "title": "Research & Development (R&D) Analyst",
        "description": "Assist in innovation, product development, stability testing, and quality improvement in cosmetic manufacturing companies."
      },
      {
        "title": "Quality Control / Quality Assurance Analyst",
        "description": "Ensure cosmetic products meet safety, hygiene, and quality standards through laboratory testing and evaluation procedures."
      },
      {
        "title": "Beauty Consultant / Skin Specialist",
        "description": "Provide professional guidance on skincare, beauty treatments, cosmetic products, and personalized beauty solutions."
      }
    ]
  },
};
