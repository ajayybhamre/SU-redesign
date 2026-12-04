// Course-specific content for: /fashion-beauty/msc-beauty-cosmetology
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/msc-beauty-cosmetology (not /public).
import coPdf from "../../../../assets/pdfs/msc-beauty-cosmetology/co.pdf";
import { labsCosmetology, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About M.Sc In Cosmetic Science and Cosmetology",
    "body": [
      "Our Specialty Doctorate in Cosmetic Science (a two-year, full-time postgraduate program) enables professional/doctoral students to learn the latest advances in the field of cosmetics, offering advanced and intermediate levels of research and development. We help you develop advanced skills leading to placement as a Manager, Regulatory Specialist. Lead Cosmetic Industry, Product Development Manager, Senior Production Officer, Quality Control Officer, Senior Regulatory Officer, Fragrance Manager"
    ],
    "itemsHeading": "Benefits of the Program as Below",
    "items": [
      "Students can aim towards becoming certified cosmetologists and start an independent beauty and cosmetology clinic.",
      "Students can also choose to further their education and pursue a PhD to gain deeper insight into the field of Cosmetic Science and Cosmetology.",
      "The university has well-equipped and modern labs to help students attain an education that strikes the perfect balance between theory and practical application.",
      "The syllabus is decided upon after great deliberation on the part of faculty members and experts from the industry."
    ]
  },

  outcomes: {
    "heading": "PEO,PO,PSO,CO",
    "groups": [
      {
        "heading": "Program Educational Objective (PEOs)",
        "items": [
          "PEO 1: The Programme will provide awareness to students regarding various types of raw materials, its uses, applications, green process, formulations methods, manufacturing process, recent trends and waste management, etc.",
          "PEO 2: The curriculum has identified essential competencies in the respective areas for which holistic corporate and research based education will be provided to the students.",
          "PEO 3: An ability to analyze the professional and scientific knowledge to impact business and industrial developments on individuals, business and society.",
          "PEO 4: An ability to function effectively in teams and individually to accomplish a common goal."
        ]
      },
      {
        "heading": "Programme Outcome (POs)",
        "items": [
          "PO1: Knowledge of the Fundamental Principles: Gain knowledge of the fundamental principles of cosmetic product and formulation designing to develop, design and deliver finished products.",
          "PO2: Communication: Effectively communicate verbally and nonverbally when interacting with an individual, group, or organization",
          "PO3: Technical Knowledge: Master students of the program will develop technical prerequisites for cosmetics industry knowledge through active learning, workshops and research projects.",
          "PO4: Advanced Methods and Process Applications: Select and apply appropriate methods, procedures, resources, and modern design-related computing tools, with an understanding of their limitations.",
          "PO5: Interdisciplinary Knowledge: Masters students will develop detailed knowledge about Packaging, Herbal cosmetics, IPR and fragrance knowledge which helps them to understand and work in multidisciplinary industry.",
          "PO6: Entrepreneurship and Innovation: Master students will develop a technocrat/ entrepreneurship and engage in innovative activities by using creative thinking to envision better ways of accomplishing professional goals.",
          "PO7: Lifelong Knowledge and Skills: Pursue lifelong learning as a means of enhancing the knowledge and skills. Recognize the professional and personal responsibility of cosmetologist to the community.",
          "PO8: Leadership and Problem Solving: Identify problems; explore and prioritize potential strategies; and design, implement, and evaluate a viable solution.",
          "PO9: Scientific and Legal responsibility: Masters Students of the program will have knowledge of professional, scientific and legal responsibility and will contribute to society through newest active research and its application.",
          "PO10: Ecofriendly Process Development: Carries out compounding procedures to produce an effective and safe cosmetic and chemical product and implements quality control measures and tests in accordance with regulations."
        ]
      },
      {
        "heading": "Programme Specific Outcome (PSO)",
        "items": [
          "PSO1: Ability to employ Fashion knowledge to enhance innovation and ensure effective industrial and research functioning.",
          "PSO2: Analyze a finished product against regulatory requirement to ensure compliance for sale and marketing in global jurisdictions."
        ]
      }
    ],
    "cta": { label: "Download CO'S", url: coPdf }
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "School of Design (PG)",
        "title": "M.Sc In Cosmetic Science and Cosmetology",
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
          },
          {
            "label": "No of Seats",
            "value": "15"
          }
        ],
        "fees": [
          {
            "label": "Academic Fees Per Year (INR)",
            "value": "Rs.80,000 /-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs.10,000 /-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs.90,000/-"
        },
        "eligibility": [
          "Graduation from any stream or equivalent professional course in any discipline from any recognised university with a minimum of 50% marks for general and open categories and 45% marks for students from reserved categories."
        ]
      }
    ],
    "itemsHeading": "Note:",
    "items": feeNotes.items
  },

  labs: labsCosmetology,

  career: {
    "heading": "Career Opportunities in M.Sc. in Cosmetic Science and Cosmetology",
    "cards": [
      {
        "title": "Cosmetic Chemists and Scientists",
        "description": "A cosmetic chemist, also known as a cosmetic scientist, does the work of a formulator. First and foremost is the strategic use and mixing of different raw materials to create cosmetic products such as nail polish, lipstick, lotion and shampoo."
      },
      {
        "title": "Cosmetic Technology",
        "description": "A Cosmetic Technology Manager manages, motivates and trains teams in the lab, selects raw materials and interacts with customers and suppliers to develop innovative and effective products and drive business forward."
      },
      {
        "title": "Fragrance Formulation and Testing",
        "description": "Perfume or fragrance chemists create perfume compositions and scents. It's a rewarding job. Understanding how the different elements react to create the perfect scent requires understanding the chemistry. Perfumers need knowledge of different perfume ingredients and their odors."
      },
      {
        "title": "Hair Care Scientist",
        "description": "Hair Care Scientists are responsible for developing prototypes of formulas, new formats and product designs that provide superior hair care experiences for both consumers and professionals."
      }
    ]
  },
};
