// "Explore SOCMS" page content. Sources: the Word file supplied for the page (USPs, VAP / Certification / FDP,
// Board of Studies, FAQ questions), sandipuniversity.edu.in/management/commonpage.php (faculty, events, placement
// partners, newsletters) and the school page (FAQ), plus the PDFs and photos supplied for the school.
// Sections show in the order below, and only these are on the page.

import { boardRows, fdp, usps } from "./socmsWord";
import { image, imagesIn, pdf } from "./socmsAssets";

const MAIN_SITE_PDF = "https://www.sandipuniversity.edu.in/management/pdf/";

// ---- Departmental events -------------------------------------------------------------
// A.Y. 2026-27 reports are the supplied PDFs; the earlier years are the lists on the main site (no PDFs supplied).
const EVENTS_2026_27 = [
  ["Zomato Campus Placement Drive - Key Accounts Manager", "zomato-campus-placement-drive-key-accounts-manager"],
  ["Tickerlab Training Session", "tickerlab-training-session"],
  ["Social Immersion Program", "social-immersion-program"],
  ["Teachers Day Celebration", "teachers-day-celebration"],
  ["Orientation Programme - Day 7", "orientation-programme-day-7"],
  ["Orientation Programme - Day 6", "orientation-programme-day-6"],
  ["Orientation Programme - Day 5", "orientation-programme-day-5"],
  ["Orientation Programme - Day 4 (Industrial Visit to Sahyadri Farms)", "orientation-programme-day-4-industrial-visit-to-sahyadri-farms"],
  ["Orientation Programme - Day 3", "orientation-programme-day-3"],
  ["Orientation Programme - Day 2", "orientation-programme-day-2"],
  ["Orientation Programme - Day 1", "orientation-programme-day-1"],
  ["Mock Personal Interview Session", "mock-personal-interview-session"],
  ["Meet with Industries - Industry Interaction Session", "meet-with-industries-industry-interaction-session"],
  ["MBA Signature Class - Live Business Case Simulation (CaseCraft MBA)", "mba-signature-class-live-business-case-simulation-casecraft-mba"],
  ["MBA Signature Classes", "mba-signature-classes"],
  ["MBA Signature Class - Business War Room", "mba-signature-class-business-war-room"],
  ["Know Your Industry", "know-your-industry"],
  ["Industrial Visit - VIP Industries Limited", "industrial-visit-vip-industries-limited"],
  ["Industrial Visit - PMI Global", "industrial-visit-pmi-global"],
  ["Guest Lecture on Careers in Intellectual Property", "guest-lecture-on-careers-in-intellectual-property"],
  ["Freshers Party (BBA & MBA)", "freshers-party-bba-mba"],
  ["Farewell Party", "farewell-party"],
  ["Engineers Day Celebration", "engineers-day-celebration"],
  ["Debate Competition", "debate-competition"],
  ["Cleanliness Drive (Swachhata Abhiyaan) - Gandhi Jayanti", "cleanliness-drive-swachhata-abhiyaan-gandhi-jayanti"],
  ["AI-Powered Digital Marketing and Revenue Growth Strategies", "ai-powered-digital-marketing-and-revenue-growth-strategies"],
  ["Guest Lecture Report Alumni Session", "guest-lecture-report-alumni-session"],
  ["Report on Industrial Visit to Sula Vineyard, Nashik", "report-on-industrial-visit-to-sula-vineyard-nashik"],
  ["Industry Visit at Nilons Enterprises Pvt. Ltd, Jalgaon, Maharashtra, India", "industry-visited-nilons-enterprises-pvt-ltd-jalgaon-maharashtra-india"],
];

const textOnly = (titles) => titles.map((title) => ({ title }));

const departmentalEvents = [
  { label: "A.Y. 2026-27", items: EVENTS_2026_27.map(([title, file]) => ({ title, url: pdf(`events/2026-27/${file}.pdf`) })) },
  {
    label: "A.Y. 2025-26",
    items: textOnly([
      "Report of 17th Report on Meet and Greet with Alumni",
      "Report of 17th Board of Studies meeting",
      "Debate Competition Report",
      "Report of Guest Session on 'Health and Hygiene'",
      "Event Report on Certificate Program in Banking, Finance and Insurance [CPBFI]",
      "Webinar on Financial Planning for Women",
      "Report on Data Science - Advanced Trends, Tools, and Applications In Securities Markets Webinar",
      "Report on Personal Financial Planning Webinar",
      "Report on Webinar by Dr. Shilpi Agarwal",
      "Report on Womens Day Programme",
      "Seminar on Career in Finance Report",
      "Webinar on Impact of Global Macroeconomic Trends on Indian Financial Markets",
      "Webinar on Career in Personal Financial Planning",
      "Seminar on Foreign Trade policy on Export & Import",
      "Webinar on How to invest in bonds and pitfalls to avoid",
      "Report on Investor Awareness Program on Mutual Fund",
      "Report on 'Build The Empire' Organised by International Business Club",
      "Report on FOSSEE Workshop",
      "Report on Zero to Hero Digital Poster Making Competition",
      "Report on Yoga and Meditation Session",
      "Report on NSE and BSE Visit",
      "Report on Industrial visit to Parle G",
      "Report on Understanding of Commodities Markets",
      "Report on Guest Session on Mindfulness",
      "Report on Placement Session",
      "Report on Motivational Speaker Activity",
      "Report on Parents Meet",
      "Report on Womens Day Programme",
      "BRM Report",
      "Report on Two Day Seminar on Union Budget 2025",
      "Webinar on Financial Planning for Women",
      "Report on Workshop on Communication Skills",
    ]),
  },
  {
    label: "A.Y. 2024-25",
    items: textOnly([
      "Report on Industrial Visit to NISM",
      "Report on Online Session of Equity Derivatives and its significance",
      "Report on the Consumer Court Visit",
      "Report on Entrepreneurship Industry Visit",
      "Report on Data Warzone",
      "Report on HR Club",
      "Report on Market Fiesta",
      "Report on Dental Hygiene",
      "Report on Cardiac Exercise Session - Zumba",
      "Report on Digital Poster Making Competition.",
      "Report on Workshop on AI & ML",
      "Report on Insurance Certification Completion from the CPBFI",
      "Report on Workshop on SQL and Advance Excel",
      "Report on Breast Cancer Awareness",
      "Report on Soft Skills",
      "Report on \"Marketing Quiz\" organized by Marketing Club",
      "Report on \"Vyapaar Vichar\" Start-up-Pitch and Sell competition (Inter-college)",
      "Report on HR Club-Team Building Activity",
      "Report on Visit to Labour Court",
      "Report on HR Club Activity on Employee Engagement Programme Conducted by BBA",
      "Report on Workshop on Power BI",
      "Report on Highlights of Salary Components",
      "Report on Guest Lecuture on Expanding your Knowledge Beyond Borders",
      "Global Immersion Program, GBS (Global Business School) Dubai Campus Report",
      "Report on inauguration of Ticker lab and Two Days FDP on Ticker",
      "Report on Training Session on Microsoft Power Apps",
      "Report on Finastra Inductiion",
      "VAP Report on (Value Added Program) and Activity On Film Literacy",
      "Report on Industrial Visit Sahyadri Farm",
    ]),
  },
  {
    label: "A.Y. 2022-23",
    items: textOnly([
      "Report on Workshop on LinkedIn Profile Building Program",
      "Report on Industry Visit ESDS",
      "Report on Industry Visit WNS",
      "Extension Report on Bajaj Finserve CPBFI Certification Course",
      "Extension Activity Campaign on Donation for Special Children's for Shree Siddivinayak School Satpur MIDC, Nashik",
      "Report on Ganesh Chaturthi at Shree Siddhivinayak School of Special Children",
      "Report on Counseling Session on Study Abroad",
      "Report on Industry Visit ABB",
      "Report on MDP on HR Analytics",
      "Report on Guest Lecuture on AI for Managres",
      "Report on Industry Visit Samsonite .",
      "Report on Global Educational Immersion Program, Dubai, 2023",
      "Report on Guest Lecture on Digital Marketing",
      "Report on Guest Lecture on Role of Data Scientist",
      "Report on Teacher's Day Celebration",
      "Report on Srilankan Students Study Tour",
      "Report on Graduation Day Event",
      "Report on Industry Visit to KVIC",
      "Report on Orientation Program 2023",
      "Report on Social Immersion Initiative",
      "Report on \"Industry Visit to KVIC, Nashik",
      "Industry Visited: - Janhvi Machines (P) Ltd, G-41, Ambad, M.I.D.C., Nashik - 422010",
    ]),
  },
  {
    label: "A.Y. 2021-22",
    items: textOnly([
      "Report on Two Days Management Development Programme on Gender Sensitization and Sexual Harassment at Work Place",
      "Report on Two Days Management Development Programme on Competency Based People Management Skills for Managers",
      "Report on Three Days Executive Development Programme",
      "Two Days Executive Development Programme on A Workshop of Case Method: Teaching, Writingand Simulation Report",
      "Two Days Management Development Programme on Communication Skills for Managerial Effectiveness Report",
      "SEBI Visit Report",
      "Report on Learning Today for Better Tomorrow",
      "Report on Fincare SFB Campus Drive",
      "A Comprehensive 90 Minutes Workshop Report",
      "Ad Mad Show - Report",
      "BBA Orientation Program Report",
      "Discussion on \"Industry-Academia-Expectations & Gaps\" Report",
      "Ethnic Day Report",
      "Fresher's Party Report",
      "Industrial Visit Report",
      "Parents Meet",
      "Workshop on Data Analysis Using Tableau Report",
      "Workshop on Using Excel for Data Science Report",
    ]),
  },
  {
    label: "Other reports",
    items: textOnly(["Report on Guest Lecture on Business and Data Analytics", "Teachers Day Report", "International Conference Report"]),
  },
];

// ---- Placement -----------------------------------------------------------------------
const PARTNERS = [
  ["HFFC", "Pune"], ["Vodafone Idea", "Mumbai"], ["Fincare Small Finance", "Nashik"], ["Property Pistol", "Pune"], ["TCS", "Pune"],
  ["Decimal Point", "Nashik"], ["Datamatics", "Nashik"], ["WNS", "Nashik"], ["Bandhan Bank", "Culcutta"], ["Suprime Equipment", "Nashik"],
  ["KOTAK Life", "Mumbai"], ["Birla Precision Tool", "Nashik"], ["Ambe Valley", "Pune"], ["BGS Group", "Pune"], ["Depth Consulting Pvt Ltd", "Pune"],
  ["Srva Education", "Gurgaon"], ["Max Life Insurance", "Mumbai"], ["Oyster Electronics", "Nashik"], ["Welmade Locking System Pvt Ltd", "Mumbai"],
  ["Axis Securities", "Mumbai"], ["IDFC First Bank", "Mumbai"], ["Proton Engineering", "Mumbai"], ["TATA Assets Management Pvt Ltd", "Mumbai"],
  ["Cashpor Micro Credit", "Mumbai"], ["Addend analytics", "Mumbai"], ["SBI Life", "Mumbai"],
];

const PLACEMENT_YEARS = ["2025-26", "2024-25", "2023-24", "2022-23"];

// ---- Board of Studies ----------------------------------------------------------------
const BOARD_PHOTOS = ["rupali-khaire", "pravin-kumar-bhoyar", "vikas-gaundare", "abhishek-singh", "nitin-ahire", "arif-mansuri"];

export default {
  usps: {
    heading: "School of Commerce & Management Studies – (USPs)",
    groups: usps,
  },

  // Faculty lists: A.Y. 2026-27 (supplied PDF, second page), BBA / B.Com faculty (supplied PDF, first page; joining and
  // leaving dates are left out) and the five IIM visiting faculty from the main site.
  team: {
    title: "Our Team",
    heading: "School of Commerce & Management Sciences Faculties",
    peopleGroups: [
      {
        heading: "List of faculty members for A.Y. 2026-27",
        people: [
          { name: "Dr. Rupali Jitendra Khaire", designation: "Professor", qualification: "MBA HRM and PhD – SNDT Mumbai University (18/12/2012)", extra: "Specialization: Management\nJoined: 25/06/2022" },
          { name: "Dr. Sachin Mahale", designation: "Associate Professor", qualification: "PhD, MBA – Nagpur University (19/11/2019)", extra: "Specialization: Management\nJoined: 01/06/2026" },
          { name: "Dr. Zahir Shaikh", designation: "Assistant Professor", qualification: "PhD, MBA – LPU, Punjab (25/05/2025)", extra: "Specialization: Management\nJoined: 18/11/2024" },
          { name: "Dr. Amardeep Bansidhar Bajpai", designation: "Assistant Professor", qualification: "M.Com and Ph.D – RTM, Nagpur University (19/01/2019)", extra: "Specialization: Commerce and management\nJoined: 22/06/2022" },
          { name: "Dr. Ankamreddi Rama Mohan", designation: "Professor", qualification: "MBA and Ph.D – ANU, Guntur (10/01/2013)", extra: "Specialization: Commerce and management\nJoined: 09/06/2021" },
          { name: "Dr. Shilpi Agarwal", designation: "Professor", qualification: "MBA and Ph.D – Pacific University Udaipur (24/07/2019)", extra: "Specialization: Commerce and management\nJoined: 10/07/2023" },
          { name: "Dr. Amit Aggrawal", designation: "Professor", qualification: "MBA and Ph.D – Dr. D.Y Patil University (31/12/2010)", extra: "Specialization: Commerce and management\nJoined: 27/06/2022" },
          { name: "Dr. Amar Jamnekar", designation: "Assistant Professor", qualification: "MBA and Ph.D – SGBAU, Amravati university (02/08/2024)", extra: "Specialization: Business Management\nJoined: 01/06/2026" },
        ],
      },
      {
        heading: "BBA and B.Com faculty",
        people: [
          ["Dr. Shailendra Baraniya", "Associate Professor", "MBA, PhD", "BBA"],
          ["Dr. Mohhamad Ali Daud", "Associate Professor", "MBA, PhD", "BBA"],
          ["Dr. Bhagawat Barik", "Associate Professor", "MBA, PhD", "BBA"],
          ["Mr. Manoj Kamber", "Assistant Professor", "MBA", "BBA"],
          ["Mr. Arunava Baidya", "Assistant Professor", "MBA (Finance)", "BBA"],
          ["Ms. Nivedita Pawar", "Assistant Professor", "MBA", "BBA"],
          ["Ms. Rajkumar Prasad", "Assistant Professor", "MSC (Statistics)", "BBA"],
          ["Mr. Aniket Alvekar", "Assistant Professor", "MBA, MCA", "BBA"],
          ["Mr. Vasanti Nikam", "Assistant Professor", "MBA, PhD (Pursuing)", "BBA"],
          ["Ms. Sharayu Sonawane", "Assistant Professor", "MBA, SET", "BBA"],
          ["Ms. Sayali Pachpute", "Assistant Professor", "M.A. (Yogashatra)", "BBA"],
          ["CA Mrs. Sejal Bothara", "Assistant Professor", "M.COM, Chartered Account", "BBA"],
          ["Ms. Shivalika Singh", "Assistant Professor", "M.COM, NET", "BBA"],
          ["Mr. Atul Gaware", "Assistant Professor", "MBA, PhD (Pursuing)", "BBA"],
          ["Mr. Laxman Patil", "Assistant Professor", "M.COM, PhD (Pursuing)", "B.COM"],
          ["Mr. Kundan Dhangar", "Assistant Professor", "MBA", "B.COM"],
          ["Mr. Rajiv Shambharkar", "Assistant Professor", "MBA", "B.COM"],
          ["Ms. Ritu Bothara", "Visiting", "MBA", "BBA"],
          ["Ms. Prachi Mhaskar", "Visiting", "MBA (Finance)", "BBA"],
          ["Mr. Nikhil Pradhan", "Visiting", "MBA", "BBA"],
          ["Mr. Rajesh Narwani", "Visiting", "MBA", "BBA"],
        ].map(([name, designation, qualification, program]) => ({ name, designation, qualification, extra: `Program: ${program}` })),
      },
      {
        heading: "Visiting faculty from the IIMs",
        people: [
          {
            name: "Dinesh Kumar",
            designation: "Professor, IIM Bangalore – Decision Sciences Chairperson, Data Centre and Analytics Lab, IIMB Chair of Excellence",
            qualification:
              "Research interest includes Business Analytics and Big Data, Artificial Intelligence, Machine Learning, Deep Learning Algorithms, Stochastic models (Reinforcement Learning Algorithms), Reliability, Optimization, Six Sigma and Performance Based Logistics.",
          },
          {
            name: "Prakash Singh",
            designation: "Professor of Banking, IIM Lucknow",
            qualification: "Research interests include Performance and Regulation of Banks, Risk Management in Financial Institutions, Microfinance, and Valuation of Start-ups.",
          },
          { name: "Shankaran Basu", designation: "Professor of Finance, IIM Bangalore", qualification: "Area: Finance" },
          { name: "Manju Jaiswall", designation: "Associate Professor, IIM Calcutta", qualification: "Academic Group: Finance and Control" },
          { name: "Naman Desai", designation: "Associate Professor, IIM Ahmedabad", qualification: "Area: Finance and Accounting" },
        ],
      },
    ],
  },

  vap: {
    title: "VAP / Certification / FDP",
    heading: "VAP / Certification / FDP",
    tables: fdp.map((group) => ({
      heading: group.year === "12/05/2023 - 26/05/2023" ? "2023-24" : group.year.replace(/\s*-\s*/, "-"),
      wide: true,
      columns: [
        "Name of the Faculty",
        "Type of Program (Professional Development Programmes, Orientation/Induction Programmes, Refresher Course, Short Term Course)",
        "Duration (in No. of days)",
        "Mode Online/Offline",
        "Start Date and End Date",
        "Name of the Organising Institution",
      ],
      rows: group.rows,
    })),
  },

  board: {
    heading: "Board of Studies",
    tables: [
      {
        wide: true,
        columns: ["Sr. No.", "Name of Member & Designation", "Institute Name with Address", "Residential Address", "Area of Specialization", "Email Address", "Photo"],
        rows: boardRows.map((row, index) => [...row.slice(0, 6), { image: image(`bos/${BOARD_PHOTOS[index]}.png`) || true, alt: row[1].split("\n")[0] }]),
      },
    ],
  },

  events: {
    type: "eventReports",
    heading: "Departmental Events",
    groups: departmentalEvents,
  },

  gallery: {
    heading: "Departmental Gallery",
    images: imagesIn("gallery/").map(({ url }, index) => ({ image: url, alt: `SOCMS departmental gallery photo ${index + 1}` })),
  },

  placement: {
    title: "Placement Tab",
    heading: "Placement",
    links: PLACEMENT_YEARS.map((year) => ({ label: `Placement Record: A.Y. ${year}`, url: pdf(`placement/placement-record-20${year.slice(2)}.pdf`) })),
    tables: [
      {
        heading: "Placement Partners",
        columns: ["Sr. No.", "Name of Company", "Location"],
        rows: PARTNERS.map(([company, place], index) => [String(index + 1), company, place]),
      },
    ],
  },

  calendar: {
    title: "Academic Calendar",
    heading: "Academic Calendar & Calendar of Events A.Y. 2026-27",
    links: [{ label: "Academic Calendar & Calendar of Events A.Y. 2026-27", url: pdf("academic-calendar-2026-27.pdf") }],
  },

  newsletters: {
    heading: "Newsletters",
    links: [
      // The 2025-26 issue is not among the supplied files, so it opens from the main site.
      { label: "Newsletter A.Y. 2025-26", url: `${MAIN_SITE_PDF}SOCMS-Insights-2025-26%20(2)%20(1).pdf` },
      ...["2024-25", "2023-24", "2022-23"].map((year) => ({ label: `Newsletter A.Y. ${year}`, url: pdf(`newsletters/newsletter-${year}.pdf`) })),
    ],
  },

  magazine: {
    heading: "Magazine",
    links: [{ label: "SOCMS Magazine 2024-25", url: pdf("magazine-2024-25.pdf") }],
  },

  organogram: {
    heading: "Organogram",
    links: [{ label: "School of Commerce & Management Studies Organogram", url: pdf("organogram.pdf") }],
  },

  // Answers are a plain-words summary of the school page's FAQ, not word for word.
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "What courses does the School of Commerce & Management Studies of Sandip University offer?",
        answer:
          "The school offers BBA, B.Com and MBA programs, plus doctoral research in management. Intake is 120 seats in BBA, 30 in B.Com and 60 in MBA. BBA has several specialisations, B.Com has a specialisation with Tally, and the MBA comes as the regular program, the New Age MBA and MBA 4.0.",
      },
      {
        question: "What is the MBA fee at Sandip University for 2026-28?",
        answer:
          "The regular MBA (HR, Finance, Marketing, International Business, Logistics and Entrepreneurship) is ₹1,35,000 a year for 2026-27. Fintech & Data Analytics is ₹1,45,000, Information Technology is ₹1,30,000, New Age MBA is ₹2,75,000 and MBA 4.0 is ₹3,50,000 a year. Library and examination charges are included; hostel is separate at ₹1,10,000 a year.",
      },
      {
        question: "What are the fees for BBA and B.Com courses at Sandip University?",
        answer:
          "BBA in Finance, Marketing, HR or International Business is ₹80,000 a year. BBA (Hons) is ₹90,000, Business Analytics ₹1,05,000, Digital Marketing ₹1,15,000, Aviation ₹1,35,000 and International Accounting & Finance (ACCA-UK) ₹1,60,000. B.Com with Tally certification is ₹35,000 a year. Library and examination charges are included.",
      },
      {
        question: "What is the eligibility criteria for MBA admission?",
        answer:
          "You need a bachelor's degree of at least three years from a recognised university, with 50% marks (45% for reserved categories). Graduates from any stream can apply. The New Age MBA (Business Analytics or Banking & Financial Services) asks for 55% in graduation or a valid CAT, XAT, MAT, state CET or SU-MAT score. MBA Aviation Management has its own stream-wise criteria.",
      },
      {
        question: "Which entrance examinations will be accepted by Sandip University for MBA?",
        answer:
          "CAT, XAT, MAT and state-level CETs such as MAH-CET are accepted. If you have not taken any of these, you can sit SU-MAT, the university's own test. Selection depends on the entrance exam marks along with the graduation percentage.",
      },
      {
        question: "Provide the placement statistics of Sandip University MBA?",
        answer:
          "The highest domestic package is ₹28 LPA, the highest international package is ₹1.12 crore and the average is ₹12 LPA. More than 250 companies recruit on campus. MBA students are trained in resume writing, mock interviews, aptitude tests and salary negotiation, and the final semester is an internship with a stipend of ₹15,000 a month.",
      },
      {
        question: "What are the specializations offered under MBA program at Sandip University?",
        answer:
          "The regular MBA offers Marketing, Finance, HR, International Business, IT, Fintech & Data Analytics, Logistics & Supply Chain and Entrepreneurship. The New Age MBA offers Business Analytics or Banking & Financial Services with an international immersion. MBA 4.0 has specialisations such as Artificial Intelligence and Content Strategy & Digital Transformation.",
      },
      {
        question: "Am I able to obtain MBA admission at Sandip University without taking CAT or MAH-CET?",
        answer:
          "Yes. Without CAT or MAH-CET you can take SU-MAT, the entrance exam conducted by Sandip University itself. XAT, MAT and other state CET scores are also accepted. The New Age MBA still needs 55% in graduation. The admissions helpline is 1800-212-2714.",
      },
      {
        question: "Is there an entrance test for BBA or B.Com at Sandip University?",
        answer:
          "No separate test. Admission is merit-based on your 10+2 result: above 45% (40% for reserved categories), in any stream. BBA Aviation Management needs 50% in 12th. Commerce, science and arts students can all apply. Helpline: 1800-212-2714.",
      },
      {
        question: "Are scholarships and concessions available, and are direct admission students eligible?",
        answer:
          "Yes, and direct admission candidates are eligible. Merit scholarships give a 100%, 75% or 50% tuition waiver for 90%+, 85–89.99% and 75–84.99% in the qualifying exam. They are capped at 15% of the intake, given first come first served, and need 75% attendance. Sports scholarships and fee concessions for children of Armed Forces, Police and Freedom Fighters are also available.",
      },
    ],
  },
};
