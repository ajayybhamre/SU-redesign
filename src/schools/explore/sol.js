// "Explore SOL" page content. Sources: the Word file supplied for the page (USPs, VAP, faculty, advisory board,
// students' voice), the supplied PDFs and photos, sandipuniversity.edu.in/law/commonpage.php (vision & mission, event
// titles, board members) and the school page (FAQ).
// Sections show in the order below, and only these are on the page.

import { achievements, advisory, team, uspHeading, usps, vapCols, vapRows, voices } from "./solWord";
import events from "./solEvents";
import { eventItems, image, pdf } from "./solAssets";

const vapBrochure = ["vap1.pdf", "vap2.pdf"];

export default {
  usps: {
    heading: uspHeading,
    items: usps,
  },

  // The main site's Vision & Mission page is summarised here in plain words.
  visionMission: {
    heading: "Vision & Mission",
    body: "The School of Law aims to produce socially responsible legal professionals with the skills the industry expects. Its curriculum was designed by academics and professionals and offers a range of specialisations.",
    groups: [
      { heading: "Vision", body: "To train socially committed legal professionals who will uphold justice in every circumstance." },
      {
        heading: "Mission",
        items: [
          "Sandip University established the School of Law intending to develop a sense of justice and fairness in students.",
          "To offer a distinctive learning environment that uses modern teaching tools, so that legal education connects with real-world practice.",
        ],
      },
    ],
  },

  team: {
    title: "Our Team",
    heading: "Law Faculties",
    people: team,
  },

  advisory: {
    heading: "Advisory Board Team",
    members: advisory.map((member) => ({ ...member, image: image(`advisory/${member.image}.png`) })),
  },

  vap: {
    title: "VAP / Certification",
    heading: "VAP / Certification",
    tables: [
      {
        wide: true,
        columns: vapCols,
        rows: vapRows.map((row, index) => [...row.slice(0, 6), { label: "View", url: pdf(vapBrochure[index]) }]),
      },
    ],
  },

  achievements: {
    type: "generic",
    heading: "Achievements",
    images: achievements.map((slug, index) => ({ image: image(`achievements/${slug}.jpg`), alt: `School of Law achievement ${index + 1}` })).filter((item) => item.image),
  },

  events: {
    type: "eventReports",
    heading: "Departmental Events",
    groups: events.map((group) => ({ label: group.label, items: eventItems(group.folder, group.titles) })),
  },

  board: {
    heading: "Board of Studies",
    body: "BoS in Law (Undergraduate), Academic Session 2023-2024 – June 2022 to June 2025.",
    tables: [
      {
        wide: true,
        columns: ["Sr. No.", "Name of Member & Designation", "Institute Name with Address", "Residential Address", "Area of Specialization", "Contact Number", "Email Address"],
        rows: [
          ["1", "Dr. Sharavari Vaidya\nDean (I/c) SOL", "Sandip University, Mahiravani, Trimbak Road, Nashik – 422 213", "Gajanan Vihar, Flat No. 2, Savarkar Nagar, Gangapur Road, Nashik", "Criminology", "9209469527", "deanlaw@sandipuniversity.edu.in"],
          ["2", "Adv. Jaydeep Shrirang Vaishampayan", "Bombay High Court & District and Session Court, Nashik", "Chaitramadhura Apartment, Modkeshwar Road, Indira Nagar, Nashik. 422009", "Practicing Advocate", "9922440346", "advocatejaydeep@gmail.com"],
          ["3", "Dr. Prafull B. Chavate\nPrincipal", "Navjeevan Education Society's Navjeevan Law College, Shivshakti Chouk, CIDCO, Nashik – 422008", "Flat no. 302, Regency Empire, Pakhal Road, Vidhate Nagar, Nashik. 422006", "Constitution and Administrative Law", "9423872411", "pchavate@yahoo.com"],
          ["4", "Dr. Md Azam Ghause\nAssistant Professor\nSchool Of Law", "Sandip University, Mahiravani, Trimbak Road, Nashik – 422 213", "Thana Road, Jharia (Dhanbad), Jharkhand", "Labour Law", "8868872646", "azam.ghause@sandipuniversity.edu.in"],
          ["5", "Mr. Ganesh Gadekar\nAssistant Professor\nSchool Of Law", "Sandip University, Mahiravani, Trimbak Road, Nashik – 422 213", "At Post – Pathardigaon, Near NMC School No. – 83, Nawale Mala, Nashik, 422010", "History", "9922872494", "ganesh.gadekar@sandipuniversity.edu.in"],
        ],
      },
    ],
    links: [{ label: "BoS in Law (Undergraduate) – member list, dated 10-03-2025", url: pdf("board-of-studies-2026.pdf") }],
  },

  grievance: {
    title: "Grievance Committee",
    heading: "Students Grievance Redressal Committee – BCI (LE-Circular-14)",
    body: "Committee Members of SGRC",
    tables: [
      {
        wide: true,
        columns: ["Sr. No.", "Name", "Designation", "Contact No"],
        rows: [
          ["1", "Dr. Sharvari Vaidya\nDean (I/C) School of Law\nSandip University, Nashik", "Chairperson", "9209469527"],
          ["2", "Mrs. Rakhee Poonawalla\nAssistant Professor,\nSchool of Law.", "Member (Faculty Members)", "8605522242"],
          ["", "Mr. Ganesh Gadekar\nAssistant Professor,\nSchool of Law.", "Member (Faculty Members)", "9922872494"],
          ["3", "Mr. Anuj Umesh Ugale\nB.B.A.LL.B(Hons)", "Member (Student Representative)", "9422761780"],
          ["", "Miss. Krithika Minalur Krishnan\nB.A.LL.B(Hons)", "Member (Student Representative)", "8891888693"],
          ["4", "Adv. Avinash Bhide\nSenior Advocate and Member of Bar Council of Maharashtra and Goa", "External Member", "9422256211"],
          ["5", "Mr. Pravin Bharati\nRegistrar ( I/C) Sandip University, Nashik", "Member Secretary", "7030935155"],
        ],
      },
    ],
    links: [{ label: "Students Grievance Redressal Committee (PDF)", url: pdf("students-grievance-committee-bci.pdf") }],
  },

  organogram: {
    heading: "Organogram",
    links: [{ label: "School of Law Organogram", url: pdf("organogram.pdf") }],
  },

  calendar: {
    title: "Academic Calendar",
    heading: "Academic Calendar 2026-27",
    links: [{ label: "Academic Calendar 2026-27", url: pdf("academic-calendar-2026-27.pdf") }],
  },

  voices: {
    title: "Students' Voice",
    heading: "Students’ Voice",
    groups: voices.map((voice) => ({ heading: `${voice.name} – ${voice.programme}`, body: voice.quote })),
  },

  // Answers are a plain-words summary of the school page's FAQ, not word for word.
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "Which law programs does Sandip University's School of Law offer?",
        answer: "Straight after 12th you can choose between two five-year integrated programs, BA LLB (Hons) and BBA LLB (Hons). Graduates of any field can take the three-year LLB (Hons). The LLM takes two years with four specialisations: Criminal Law, Constitutional & Administrative Law, Corporate & Commercial Law, and Mediation Law. Research candidates can pursue a PhD through the Law Research Centre.",
      },
      {
        question: "BA LLB or BBA LLB: Which should I choose?",
        answer: "Both take five years and award an LLB. BA LLB includes subjects like political science and history, which suit court advocacy and judiciary exams. BBA LLB adds business, finance and accounts, which suits corporate law or jobs at large firms.",
      },
      {
        question: "Is a 5-year integrated LLB better than a 3-year LLB after graduation?",
        answer: "Neither is better for everyone. The five-year course suits students who finish 12th and are sure about law, and it saves a year overall. The three-year LLB suits students who already hold a degree or decide on law later. Both lead to the same LLB.",
      },
      {
        question: "What is the eligibility for BA LLB and BBA LLB, and can science or commerce students apply?",
        answer: "Students from any 12th stream (science, commerce or arts) can apply. The marks needed are 45% for the General category, 42% for OBC and 40% for SC/ST.",
      },
      {
        question: "Which LLM specialisations are offered, and is the LLM 1 year or 2 years?",
        answer: "The LLM takes two years. The specialisations are Criminal Law (courtroom or prosecution work), Constitutional & Administrative Law (governance and public law), Corporate & Commercial Law (business and contracts) and Mediation Law (out-of-court dispute resolution). Pick the one that matches your target career.",
      },
      {
        question: "What are the law program fees for 2026-27?",
        answer: "Bachelor's law programs cost ₹80,000 a year: ₹70,000 academic fees plus ₹10,000 for library and exams. The LLM costs ₹60,000 a year: ₹50,000 academic plus a ₹10,000 special fee. Good 12th marks or a sports medal may qualify you for a scholarship that reduces tuition.",
      },
      {
        question: "Is the School of Law approved by the Bar Council of India?",
        answer: "Yes, the Bar Council of India approves the law programs. This approval is what allows you to enrol as an advocate and sit the All India Bar Examination (AIBE). Approval details are on the university's Approvals page.",
      },
      {
        question: "Does the School of Law have a moot court, legal aid clinic, and internship support?",
        answer: "Yes. There is an on-campus moot court, and the school runs its own national moot court competition, held four times so far. Students join legal aid camps in villages around Nashik, visit courts, Lok Adalats and jails, and take short courses in legal drafting.",
      },
      {
        question: "What are the placement outcomes for law graduates?",
        answer: "Some graduates work at ICICI Bank, KPMG, JP Morgan and Amazon, and many practise as advocates. The on-campus Centre for Career Counselling and Higher Studies helps with jobs, judiciary preparation and master's studies. Year-wise details are on the placements page.",
      },
      {
        question: "Can I practise as a lawyer or appear for judiciary exams after an LLB from Sandip University?",
        answer: "Yes, if the LLB is BCI-approved. After graduating you register with your State Bar Council, pass the AIBE and can then practise. Judiciary rules have changed: the Supreme Court made changes in August 2026, and from April 2027 candidates need at least one year of practice before the Civil Judge exam. Until March 2027, fresh graduates can still apply directly.",
      },
    ],
  },
};
