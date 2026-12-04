// Course-specific content for: /pharma/b-pharma
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/b-pharma (not /public).
import courseOutcomes from "../../../../assets/pdfs/b-pharma/course-outcomes.pdf";
import { labs, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About B.Pharm",
    "body": [
      "B.Pharm program is an undergraduate program, which is taught for four years and eight semesters. In B.Pharm, various subjects are taught such as medicines and their uses, medicinal chemistry, drug formulation, and drug research. After learning these subjects, students can make a good career. As one of the best colleges for Bachelors in Pharmacy, Sandip University has dedicated labs for pharmaceutical students to help them hone their skills.",
      "Sandip University also collaborates with industry experts to design an industry-synced curriculum for the B.Pharm program. This program is the first step towards pursuing further education in pharmaceutical science. After completing this program, students can either join the industry as employable professionals or pursue postgraduate programs in pharmacy."
    ]
  },

  outcomes: {
    "heading": "PEO,PO,PSO,CO",
    "groups": [
      {
        "heading": "Program Educational Objective (PEO's)",
        "items": [
          "PEO1: Amalgamate pharmacy knowledge and skills for employment and entrepreneurship.",
          "PEO2: Endeavour for life-long learning in their profession.",
          "PEO3: Contribute to society using their knowledge, skills, attitude, ethics, leadership, and values."
        ]
      },
      {
        "heading": "Programme Outcome (PO's)",
        "items": [
          "PO1: Pharmacy knowledge: Possess knowledge and comprehension of the core and basic knowledge associated with the profession of pharmacy, including biomedical sciences; pharmaceutical sciences behavioural, social and administrative pharmacy sciences and manufacturing practices.",
          "PO2: Planning Abilities: Demonstrate effective planning abilities including time management, resource management, delegation skills and organizational skills. Develop and implement plans and organize work to meet deadlines",
          "PO3: Problem analysis: Utilize the principles of scientific enquiry, thinking analytically, clearly and critically, while solving problems and making decisions during daily practice. Find analyze, evaluate and apply information systematically and shall make defensible decisions.",
          "PO4: Modern tool usage: Learn, select and apply appropriate methods and procedures, resources and modern pharmacy related computing tools with an understanding of the limitations.",
          "PO5: Leadership skills: Understand and consider the human reaction to change, motivation issues, leadership and team-building when planning changes required for fulfillment of practice, professional and societal responsibilities. Assume participatory roles as responsible citizen or leadership roles when appropriate to facilitate improvement in health and well-being.",
          "PO6: Professional Identity: Understand, analyze and communicate the value of their professional roles in society (e.g. healthcare professionals, promoters of health, educators, managers, employers, employees.)",
          "PO7: Pharmaceutical Ethics: Honor personal values and apply ethical principles in professional and social contexts. Demonstrate behavioral that recognizes cultural and personal variability in values, communication and lifestyles. Use ethical frameworks; apply ethical principles while making decisions and take responsibility for the outcomes associated with the decisions.",
          "PO8: Communication: Communicate effectively with the pharmacy community and with society at large, such as, being able to comprehend and write effective reports, make effective presentations and documentation, and give and receive clear instructions.",
          "PO9: The Pharmacist and Society: Apply reasoning informed by the contextual knowledge to assess societal, health, safety and legal issues and the consequent responsibilities relevant to the professional pharmacy practice",
          "PO10: Environment and Sustainability: Understand the impact of the professional pharmacy solutions in societal and environmental contexts, and demonstrate the knowledge of, and need of sustainable development",
          "PO11: Life-long learning: Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change. Self-assess and use feedback effectively from others to identify learning needs and to satisfy these needs on an ongoing basis."
        ]
      }
    ],
    "cta": { label: "Download CO'S", url: courseOutcomes }
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "SCHOOL OF PHARMACEUTICAL SCIENCE (UG)",
        "title": "B.PHARM",
        "facts": [
          {
            "label": "Semesters",
            "value": "8"
          },
          {
            "label": "Years",
            "value": "4"
          },
          {
            "label": "Mode",
            "value": "Sem"
          }
        ],
        "fees": [
          {
            "label": "Academic Fees Per Year (INR)",
            "value": "Rs. 1,25,000 /-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs. 10,000 /-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs.1,35,000/-"
        },
        "eligibility": [
          "The candidate should have passed 10+2 examination or its equivalent examination with English as one of the subjects and Physics, Chemistry, Mathematics or Biology as optional subjects individually."
        ]
      }
    ],
    ...feeNotes,
  },

  labs,

  career: {
    "heading": "Career Opportunities in B.Pharm",
    "cards": [
      {
        "title": "Community Pharmacist",
        "description": "A community pharmacist is a local pharmacist who works in a retail pharmacy or retail drug store. Its main activity is to distribute medicines to the general public after careful consideration of the doctor's prescription."
      },
      {
        "title": "Hospital Pharmacist",
        "description": "Hospital pharmacists dispense medicines after confirming the doctor's prescription, just like community pharmacists, but they do so at the hospital's dispensing pharmacy"
      },
      {
        "title": "Medical Representative",
        "description": "This profession allows you to travel and meet highly qualified and respected members of the medical profession viz Physicians and other medical personnel."
      },
      {
        "title": "Drug Inspector",
        "description": "A drug inspector is one of the most lucrative career options for students with a B. Pharmacy degree"
      }
    ]
  },
};
