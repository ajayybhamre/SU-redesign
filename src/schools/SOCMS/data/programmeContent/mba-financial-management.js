// Course-specific content for: /management/mba-financial-management
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site.
// Curriculum and PO/PSO (+ their PDFs) are the same MBA documents used by MBA Marketing Management and are reused from there.
// Labs and the fee note are shared with BBA Financial Management (bba-financial-management.js).
import bbaFm from "./bba-financial-management.js";
import mbaMarketing from "./mba-marketing-management.js";

export default {
  overview: {
    "heading": "MBA in Financial Management, Nashik",
    "body": [
      "Sandip University, a prominent name in the education industry, offers two-year (four-semester) full-time master's program in Financial Management. Candidates must have passed a bachelor's degree in the relevant stream with the necessary subjects. Our students have the best faculty who educates them to be the professionals that the industry demands.",
      "Our curriculum is revised as per the industry standard after consulting the subject specialist. We aim to develop an industry-synced syllabus so you can work nationally and internationally.",
      "Candidates interested in finance may choose Sandip University to pursue their bachelor's degree. So, connect with the top finance MBA colleges in Maharashtra for admission."
    ],
    "itemsHeading": "Why Choose MBA in Finance as Your PG Course?",
    "items": [
      "Versatile Profession –  MBA in finance manages the cost and the capital for all sectors. Therefore, it is not limited to a specific part.",
      "Comprehensive Syllabus – The curriculum covers numerous topics such as economics, leadership, statistics, strategy, etc.",
      "Increased Demand – Professionals are usually employed at managerial levels, and the demand will never cease",
      "Lucrative Employment Options – You are employed as an investment banker, financial analyst, loan officer, credit analyst and many more.",
      "Better Earning Possibilities – You have skills and knowledge that are in high demand, so you have the opportunity to earn well."
    ],
    "cardsHeading": "What Makes us the Best MBA in Finance Colleges in Maharashtra?",
    "cards": [
      "UGC Recognised",
      "Hostel and Canteen Facilities",
      {
        "title": "Clean and Green Campus",
        "description": "spreads across 250 plus acres"
      },
      "Labs with the Latest Tools"
    ]
  },

  curriculum: mbaMarketing.curriculum,

  outcomes: mbaMarketing.outcomes,

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [[
      {
        "title": "MBA With Specialization in (Financial Management)",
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
    heading: "Career Opportunities in MBA (Financial Management)",
    cards: [
      {
        "title": "Financial Advisor",
        "description": "Financial advisors advise clients on investments, taxes, estate planning, college savings accounts, insurance, mortgages, and retirement. They are also known as Personal Financial Advisors, Financial Planners, Financial Advisors, Financial Services Advisors and Investment Advisors"
      },
      {
        "title": "Financial Analyst",
        "description": "Financial analysts track a company's financial performance against plans, analyze performance and market conditions to generate forecasts, and produce regular reports to inform senior management of tactical and strategic decisions."
      },
      {
        "title": "Budget Analyst",
        "description": "Budget Analysts examine price range proposals to decide the finest allocation of undertaking funds. They are answerable for reviewing price range proposals and requests for funding, comparing spending needs, and undertaking cost-gain analysis, amongst different duties."
      },
      {
        "title": "Financial Manager",
        "description": "Financial managers create monetary reports, direct investments, and create plans and techniques for the long-time period monetary advantage of a commercial enterprise or organization"
      }
    ],
  },
};
