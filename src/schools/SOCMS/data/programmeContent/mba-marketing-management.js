// Course-specific content for: /management/mba-marketing-management
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site.
// PDFs live in src/assets/pdfs/mba-marketing-management (not /public); the other MBA specialisations reuse them.
// Labs and the fee note are shared with BBA Financial Management (bba-financial-management.js).
import bbaFm from "./bba-financial-management.js";
import curriculumPdf from "../../../../assets/pdfs/mba-marketing-management/curriculum.pdf";
import coMba from "../../../../assets/pdfs/mba-marketing-management/co-mba.pdf";

export default {
  overview: {
    "heading": "Best College for Marketing Management in Nashik",
    "body": [
      "Sandip University is one of the top MBA colleges for marketing in Maharashtra. Marketing management students of Sandip University know competitive dynamics, organisational communications, consumer behaviour, and customer relationship management.",
      "Masters in Business Administration (MBA) is a 2 year PG program and the curriculum is divided into 4 semesters.",
      "These are just a few points that make us the top MBA colleges for marketing in Maharashtra. So, if you need assistance to get admission for MBA in Marketing Management, consider reaching out to us for more."
    ],
    "itemsHeading": "Why Choose Us For MBA In Marketing Management?",
    "items": [
      "Get Placement – Sandip University students receive 100% assistance to secure a placement in one of the leading MNCs for an attractive and viable package. We ensure the best career in marketing management for our students.",
      "Paid Internships – Students of Sandip University are privileged for paid and mandatory internships. It is a part of the curriculum that helps develop essential skills and they are ready for a corporate life.",
      "Beautiful and Huge Campus – Our university spans across an area of more than 250 acres. We have an impressive and attractive infrastructure along with a lush green campus."
    ]
  },

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "MBA - Curriculum", url: curriculumPdf }],
  },

  outcomes: {
    title: "PO, PSO",
    heading: "PO,PSO",
    groups: [
      { heading: "Programme Outcome (PO's)", items: [
        "PO1: Apply knowledge of management theories and practices to solve business problems.",
        "PO2: Foster analytical and critical thinking abilities for data-based decision making.",
        "PO3: Develop value-based leadership ability.",
        "PO4: Understand, analyze, and communicate global, economic, legal, and ethical aspects of business.",
        "PO5: Lead themselves and others in the achievement of organizational goals, contributing effectively to a team environment.",
        "PO6: Apply the fundamental knowledge of management sciences to optimally solve complex business problems."
      ] },
      { heading: "Program Specific Outcomes (PSO's)", items: [
        "PSO1: Inculcate the ability to gain multidisciplinary knowledge through simulated problems, case analysis, projects, and industrial training.",
        "PSO2: Demonstrate the practice of professional ethics and standards for societal and environmental well-being.",
        "PSO3: Apply professional standards, theory, and research to address business problems within specific concentrations.",
        "PSO4: Recognize the need to adapt business practices to the opportunities and challenges of an evolving global environment."
      ] },
    ],
    cta: { label: "Download CO'S", url: coMba },
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [[
      {
        "title": "MBA With Specialization in (Marketing Management)",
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
    heading: "Career Opportunities in MBA (Marketing Management)",
    cards: [
      {
        "title": "Brand Manager",
        "description": "A brand manager is a professional responsible for ensuring that a company's products, services, and product lines resonate with current or potential customers."
      },
      {
        "title": "Sales Manager",
        "description": "A Sales Manager, or Sales Department Manager, is chargeable for overseeing every day operations withinside the income branch. Their responsibilities consist of hiring and education income group of workers, relaying statistics from higher control to branch group of workers approximately income quotas and producing ends in divide amongst Sales Representatives."
      },
      {
        "title": "Business Development Manager",
        "description": "A Business Development Manager is an expert who's answerable for the increase in their department. They paintings with their income group to expand at the same time useful proposals, negotiate agreement phrases and talk correctly with stakeholders."
      },
      {
        "title": "SEO Manager",
        "description": "Search engine marketing Managers are liable for planning, imposing and coping with company's common search engine marketing method. It typically covers a variety of tasks such as Web marketing, web analytics, content strategy planning, link building, and keyword strategy."
      }
    ],
  },
};
