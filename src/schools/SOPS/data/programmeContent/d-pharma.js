// Course-specific content for: /pharma/d-pharma
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/d-pharma (not /public).
import courseOfStudy from "../../../../assets/pdfs/d-pharma/course-of-study.pdf";
import { labs, feeNotes } from "./shared.js";

export default {
  overview: {
    "heading": "About D.Pharm",
    "body": [
      "Diploma in Pharmacy is a two-year course with a mix of theoretical knowledge and practical skills. This helps students become job-ready in the pharmaceutical industry. After completing this course, students can work in Pharmaceutical sector in public and private sector. At Sandip University, students who are pursuing D.Pharm can also train to be entrepreneurs and they can start their own business. Once you have this qualification, you can start your own pharmacy store and medical store. In this program, students are taught about various subject such as Pharmaceutics, Pharmaceutical Chemistry, Human Anatomy and Physiology, and Community Pharmacy and Management.",
      "D.Pharm is an excellent program to pursue before opting for a Bachelor’s degree in Pharmacy. Through this program students are made aware about whether they should pursue higher qualifications in the field and drive cutting-edge research in the pharmaceutical sector.",
      "There are certain benefits that this program offers. Some of the benefits that this program offers are:"
    ],
    "itemsHeading": "Benefits of the Program",
    "items": [
      "Well-qualified and experienced faculty train the students to become valuable assets in the industry sector",
      "An industry-oriented curriculum, which helps the students to be trained for the industry skills and work in the industry.",
      "High tech labs skills which helps the students to work effectively in the labs",
      "State of art modern facilities to have a wholesome and holistic experience in campus and while studying",
      "Soft skills and Personality Development Workshops for the students to groom them and develop their personality to crack interviews."
    ]
  },

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "D.Pharm - Course of Study", url: courseOfStudy }],
  },

  outcomes: {
    "heading": "PEO,PO,PSO",
    "groups": [
      {
        "heading": "Program Educational Objective (PEO's)",
        "items": [
          "PEO1: To develop pharmacist who will amalgamate pharmacy knowledge and skills for employment and entrepreneurship.",
          "PEO2: To develop pharmacist who will endeavour for life-long learning in their profession.",
          "PEO3: To develop pharmacist who will contribute to society using their knowledge, skills, attitude, ethics, leadership and values."
        ]
      },
      {
        "heading": "Programme Outcome (PO's)",
        "items": [
          "PO1: Pharmacy Knowledge: Possess knowledge and comprehension of the core and basic knowledge associated with the profession of pharmacy",
          "PO2: Modern tool usage: Learn, select, and apply appropriate methods and procedures, resources, and modern pharmacy-related computing tools with an understanding of the limitations.",
          "PO3: Leadership skills: Understand and consider the human reaction to change, motivation issues, leadership and team-building when planning changes required for fulfilment of practice, professional and societal responsibilities. Assume participatory roles as responsible citizens or leadership roles when appropriate to facilitate improvement in health and wellbeing.",
          "PO4: Professional Identity: Understand, analyse and communicate the value of their professional roles in society (e.g. health care professionals, promoters of health, educators, managers, employers, employees).",
          "PO5: Pharmaceutical Ethics: Honour personal values and apply ethical principles in professional and social contexts. Demonstrate behaviour that recognizes cultural and personal variability in values, communication and lifestyles. Use ethical frameworks; apply ethical principles while making decisions and take responsibility for the outcomes associated with the decisions.",
          "PO6: Communication: Communicate effectively with the pharmacy community and with society at large, such as, being able to comprehend and write effective reports, make effective presentations and documentation, and give and receive clear instructions.",
          "PO7: The Pharmacist and society: Apply reasoning informed by the contextual knowledge to assess societal, health, safety and legal issues and the consequent responsibilities relevant to the professional pharmacy practice.",
          "PO8: Environment and sustainability: Understand the impact of the professional pharmacy solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.",
          "PO9: Life-long learning: Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change. Self-assess and use feedback effectively from others to identify learning needs and to satisfy these needs on an ongoing basis."
        ]
      }
    ]
  },

  fees: {
    "heading": "Fee Structure & Eligibility",
    "programmes": [
      {
        "group": "SCHOOL OF PHARMACEUTICAL SCIENCE (DIPLOMA)",
        "title": "D.Pharm",
        "facts": [
          {
            "label": "Semesters",
            "value": "-"
          },
          {
            "label": "Years",
            "value": "2 Years"
          },
          {
            "label": "Mode",
            "value": "Annual"
          }
        ],
        "fees": [
          {
            "label": "Academic Fees Per Year (INR)",
            "value": "Rs. 80,000 /-"
          },
          {
            "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
            "value": "Rs. 5,000 /-"
          }
        ],
        "total": {
          "label": "Fees Per Year",
          "value": "Rs.85,000/-"
        },
        "eligibility": [
          "Passed 10+2 examination with Physics and Chemistry as compulsory subjects along with Mathematics/ Biology subject."
        ]
      }
    ],
    ...feeNotes,
  },

  labs,

  career: {
    "heading": "Career Opportunities in D.Pharm",
    "cards": [
      {
        "title": "Pharmacy Clerk",
        "description": "Pharmacists have many responsibilities, such as filling prescriptions for customers, completing checkout transactions, and updating patient records."
      },
      {
        "title": "Pharmacy Dispenser",
        "description": "A pharmacy dispenser assists with prescription preparation and dispensing, assist with inventory management, ordering and pharmacy replenishment. Sole responsibility for the operation of the pharmacy and junior staff as required."
      },
      {
        "title": "Pharmacy Assistant",
        "description": "A pharmacy assistant assists the pharmacist by handling all the necessary paperwork to ensure that the pharmacy is operating efficiently."
      },
      {
        "title": "Pharmacy Technician",
        "description": "Pharmacy technician assist pharmacists with inventory, labeling, record keeping, prescription processing, and other tasks as needed"
      }
    ]
  },
};
