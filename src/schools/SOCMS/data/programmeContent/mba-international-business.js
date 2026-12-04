// Content for /schools/management/mba-international-business  (MBA in International Business)
// Migrated from https://www.sandipuniversity.edu.in/management/mba-international-business.php (scraped content.txt: mba-international-business).
//
// Assets: shared SOCMS lab photos in src/assets/images/programs/management/labs/; shared PDFs in src/assets/pdfs/programs/management/ (co-po-pso-mba.pdf, mba-course-structure-2025.pdf).
// Source gaps: no hero banner or tagline; no achievement data; no Board of Studies data; the curriculum PDF is shared by all MBA specialisations on the source site (SUN MBA DM structure 2025).

import { photosFrom } from "./assetHelpers.js";
import coPdf from "../../../../assets/pdfs/programs/management/co-po-pso-mba.pdf";
import curriculumPdf from "../../../../assets/pdfs/programs/management/mba-course-structure-2025.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/management/labs/*.jpg", { eager: true, import: "default" }),
  "SOCMS Labs & Classrooms",
);

export default {
  overview: {
    body: "Master of Business Administration in international business is a two-year course (four semesters). We follow a curriculum that will equip students for multinational standards. Our syllabus is designed after consulting industry experts so our students are prepared for global competitions.",
  },
  benefits: {
    title: "Benefits of MBA in International Business, Nashik",
    items: [
      "Cultural Understanding and Global Perspective: Students of this stream have exposure to learn and discover the business standards and methodologies of the international market. It helps broaden the horizon of running a business in a different state and country.",
      "Boost your Employment Opportunities with Global Business Career after MBA: Employers are eagerly looking for international business graduates as they have knowledge with a broader perspective. So, earning an MBA in IB management means you are expanding your opportunities across different sectors.",
      "Knowledge of International Trade and Markets: This is one of the most vital aspects of an international business management program because you understand the dynamics of the global market.",
      "Strategic Decision-Making Skills: Sandip University has a well-structured international business course that empowers students with decision-making ability and strategic thinking.",
    ],
  },
  whySandip: {
    title: "Why Choose Sandip University for MBA in International Business, Nashik?",
    body: "Students willing to take their career to another level may contact us and enrol themselves for MBA in international business management course.",
    items: [
      "Guaranteed Placement Assistance",
      "Paid Internship",
      "Certified and Experienced Faculty",
      "Campus on 250 plus Acres",
      "Hygienic Canteen",
      "Wi-Fi enabled Hostel and Campus",
    ],
  },
  syllabus: {
    links: [
      {
        label: "Curriculum",
        url: curriculumPdf,
      },
    ],
  },
  outcomes: {
    cta: {
      label: "Download Course Outcomes (COs)",
      url: coPdf,
    },
    groups: [
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Apply knowledge of management theories and practices to solve business problems.",
          "PO2: Foster analytical and critical thinking abilities for data-based decision making.",
          "PO3: Develop value-based leadership ability.",
          "PO4: Understand, analyze, and communicate global, economic, legal, and ethical aspects of business.",
          "PO5: Lead themselves and others in the achievement of organizational goals, contributing effectively to a team environment.",
          "PO6: Apply the fundamental knowledge of management sciences to optimally solve complex business problems.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: Inculcate the ability to gain multidisciplinary knowledge through simulated problems, case analysis, projects, and industrial training.",
          "PSO2: Demonstrate the practice of professional ethics and standards for societal and environmental well-being.",
          "PSO3: Apply professional standards, theory, and research to address business problems within specific concentrations.",
          "PSO4: Recognize the need to adapt business practices to the opportunities and challenges of an evolving global environment.",
        ],
      },
    ],
  },
  fees: {
    tables: {
      PG: {
        facts: [
          {
            label: "Duration",
            value: "2 Years / 4 Sem",
          },
          {
            label: "Mode",
            value: "Semester",
          },
          {
            label: "Academic Fees",
            value: "₹1,25,000 / year",
          },
          {
            label: "Special Fees",
            value: "₹10,000 / year",
            note: "Incl. Library & Examination Fees",
          },
          {
            label: "Total Fees",
            value: "₹1,35,000 / year",
          },
        ],
        eligibility: "Passed Bachelor Degree of minimum 3 years duration Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination.",
      },
    },
    notes: [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 deposit (at the time of admission only, refundable; minimum 4 occupancy).",
      "Transportation Fees as applicable, based on Route and Pick Up Point.",
      "Uniform Cost ₹6,000/-.",
    ],
  },
  labs: {
    images: labPhotos,
  },
  achievement: {
    body: "Achievements details will be updated soon.",
  },
  career: {
    cards: [
      {
        title: "Finance Analyst",
        description: "International market dynamics are different but interrelated. It's a very complex structure and the job of an international financial analyst is to know all these markets and produce reports on investments in these markets",
      },
      {
        title: "Business Development Manager",
        description: "This is a very important position as the Business Development Manager must ensure growth and development and work closely with the marketing and sales teams operating in international markets.",
      },
      {
        title: "International Marketing Manager",
        description: "International Marketing Managers are professionals responsible for creating and executing marketing strategies for international markets",
      },
      {
        title: "International Product Manager",
        description: "International Product Managers have full responsibility for products and services sold internationally",
      },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
