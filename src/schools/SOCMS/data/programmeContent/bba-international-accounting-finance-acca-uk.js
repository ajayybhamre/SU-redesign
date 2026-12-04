// Content for /schools/management/bba-international-accounting-finance-acca-uk  (BBA International Accounting & Finance (ACCA-UK))
// Migrated from https://www.sandipuniversity.edu.in/management/ (scraped content.txt: international-accounting-finance).
//
// Assets: shared SOCMS lab photos in src/assets/images/programs/management/labs/, shared CO PDF in
// src/assets/pdfs/programs/management/co-po-pso-bba.pdf.
// Source gaps: no hero banner or tagline; no Board of Studies data; outcomes are only the two generic PO and two PSO statements plus the shared CO PDF (no PEOs); no achievement table on the source page; no curriculum PDF, so no syllabus section.

import { photosFrom } from "./assetHelpers.js";
import coPdf from "../../../../assets/pdfs/programs/management/co-po-pso-bba.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/management/labs/*.jpg", { eager: true, import: "default" }),
  "SOCMS Labs & Classrooms",
);

export default {
  "overview": {
    "body": "BBA (International Accounting & Finance) is a unique program offered by Sandip University in association with a Platinum Approved Learning Partner of ACCA. The program enables students to pursue a Bachelor's degree while preparing for the globally recognized ACCA qualification, combining academic theory with practical insights. Students graduate with dual qualifications in a shorter time frame, enhancing both academic and professional credibility. The curriculum is aligned with ACCA’s global standards including IFRS, business strategy, and financial management. The integrated structure ensures seamless progression from academic learning to professional certification without duplication of subjects. Students also gain access to mentorship, industry exposure, and networking opportunities. So, if you are passionate about BBA International Accounting & Finance (ACCA-UK), get admission to Sandip University for your bachelor's course.",
    "items": [
      "Dual Degree Advantage with ACCA integration",
      "9 ACCA paper exemptions",
      "Only 4 papers remaining to complete ACCA.",
      "Global career opportunities in top firms and MNCs",
      "Distinguished Faculty"
    ]
  },
  syllabus: {
    body: "Syllabus will be published soon.",
    links: [{ label: "Syllabus", url: "#" }],
  },

  "outcomes": {
    "cta": {
      "label": "Download Course Outcomes (COs)",
      "url": coPdf
    },
    "groups": [
      {
        "heading": "Programme Outcomes (POs)",
        "items": [
          "PO1: Ability to employ managerial skills to enhance coordination and ensure effective organizational functioning.",
          "PO2: Ability to use knowledge gained for solving business problems."
        ]
      },
      {
        "heading": "Programme Specific Outcomes (PSOs)",
        "items": [
          "PSO1: Ability to employ commerce skills to enhance coordination and ensure effective organizational functioning.",
          "PSO2: Ability to use knowledge gained for solving commerce & business problems."
        ]
      }
    ]
  },
  "fees": {
    "tables": {
      "UG": {
        "facts": [
          {
            "label": "Duration",
            "value": "3 Years / 6 Sem"
          },
          {
            "label": "Mode",
            "value": "Semester"
          },
          {
            "label": "Academic Fees",
            "value": "₹1,50,000 / year"
          },
          {
            "label": "Special Fees",
            "value": "₹10,000 / year",
            "note": "Incl. Library & Examination Fees"
          },
          {
            "label": "Total Fees",
            "value": "₹1,60,000 / year"
          }
        ],
        "eligibility": "Passed 10+2 or equivalent course in any discipline from recognised Board / Council / University with minimum 45% marks for general (open) category and 40% marks for reserved category."
      }
    },
    "notes": [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 deposit (at the time of admission only, refundable; minimum 4 occupancy).",
      "Transportation Fees as applicable, based on Route and Pick Up Point.",
      "Uniform Cost ₹6,000/-."
    ]
  },
  "labs": {
    "images": labPhotos
  },
  achievement: {
    body: "Achievements will be updated soon.",
  },

  "career": {
    "cards": [
      {
        "title": "Management Accountant",
        "description": "Supports business planning by managing budgets, costs, and financial performance analysis."
      },
      {
        "title": "Financial Reporting Analyst",
        "description": "Prepares and analyzes financial statements and reports for management and stakeholders."
      },
      {
        "title": "Corporate Finance Manager",
        "description": "Manages investments, mergers, funding, and financial strategies for corporate growth."
      },
      {
        "title": "Senior Consultant",
        "description": "Leads complex business or financial consulting projects and provides strategic solutions to clients."
      }
    ]
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
