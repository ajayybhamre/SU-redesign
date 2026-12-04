// "Explore SOCSE" page content. Sources: the Word file supplied for the page (USPs, VAP, team, awards,
// achievements, board of studies, 2026-27 and 2025-26 events), sandipuniversity.edu.in/computer-science/commonpage.php
// (vision & mission, older events, newsletters) and the school page (FAQ), plus the PDFs and photos supplied.
// Sections show in the order below, and only these twelve are on the page.

import raw from "../data/content/raw/socse.json";
import { boardCse, events as wordEvents, facultyAchievements, facultyAwards, studentAchievements, team as facultyTeam, usps as wordUsps, vapCse, vapCsa } from "./socseWord";
import { image, imagesIn, pdf } from "./socseAssets";

const view = (path) => ({ label: "View", url: pdf(path) });

// ---- Departmental events -------------------------------------------------------------
// A.Y. 2026-27 and 2025-26 are the lists in the Word file. Older years come from the website
// (./raw/socse.json). A 2026-27 title that has a PDF links to it; position in the Word list -> file.
const EVENT_PDF_2026_27 = {
  1: "sun-launch-pad-2026",
  2: "expert-lecture-on-ipr",
  3: "ieee-aspp-ebsco-workshop",
  4: "fdp-integrating-ai-into-modern-pedagogy",
  5: "industrial-visit-second-year-btech-aiml",
  6: "industrial-visit-net-leap",
  7: "industrial-visit-sumago-infotech",
  8: "computer-training-program",
  9: "technical-skill-enhancement-industry-readiness-program",
  10: "python-training-program-qspider",
  11: "teachers-day-celebration-03-sept-2026",
  12: "engineers-day-celebration-15-sept-2026",
  13: "parents-teacher-meeting-26-sept-2026",
  14: "nss-blanket-distribution-drive",
  15: "deekshrambh-2026-induction-program",
  16: "orientation-program",
  17: "industrial-visit-11-aug-2026",
  18: "expert-lecture-world-entrepreneurship-day",
  21: "workshop-on-generative-ai-ibm-skillsbuild",
  22: "technical-poster-competition",
  23: "research-gap-analysis-literature-survey",
  24: "awareness-program-community-engagement",
  25: "teachers-day-2026-report",
  26: "fdp-innovation-future-career-opportunities",
  27: "expert-lecture-recent-trends-in-ai",
  28: "project-guidance-session-by-alumni",
  29: "kargil-vijay-diwas-celebration",
  30: "guru-purnima-celebration",
  31: "alumni-meet-2026",
  32: "tree-plantation-program",
};

const eventSection = raw.sections.find((section) => /^Events/i.test(section.heading));
const eventGroups = [];
for (const block of eventSection.blocks) {
  if (block.t === "strong") eventGroups.push({ label: block.text.replace(/^Events\s+/i, ""), items: [] });
  else if (block.t === "ul" && eventGroups.length) eventGroups.at(-1).items.push(...block.items);
}

const departmentalEvents = eventGroups.map((group) => {
  const year = Object.keys(wordEvents).find((key) => group.label.includes(key));
  if (!year) return { label: group.label, items: group.items.map((title) => ({ title })) };
  const items = wordEvents[year].map((title, index) => {
    const file = year === "2026-27" ? EVENT_PDF_2026_27[index + 1] : null;
    return file ? { title, url: pdf(`events/2026-27/${file}.pdf`) } : { title };
  });
  return { label: group.label, items };
});

// ---- Infrastructure --------------------------------------------------------------------
const INFRA_CATEGORIES = [
  ["computer-lab", "Computer Lab"],
  ["library", "Library"],
  ["gym", "Gym"],
  ["canteen", "Canteen"],
  ["hostel", "Hostel"],
  ["classroom", "Classroom"],
];
const infraImages = INFRA_CATEGORIES.flatMap(([prefix, category]) =>
  imagesIn("infrastructure/")
    .filter(({ name }) => name.startsWith(`${prefix}-`))
    .map(({ url }, index) => ({ image: url, alt: `${category} ${index + 1}`, category })),
);

// ---- Value Added Programs --------------------------------------------------------------
// Tables as in the Word file; each row's brochure is the matching PDF (same order as the rows).
const VAP_COLUMNS = ["Sr. No.", "Program", "Commencement of the program", "Duration in Hrs", "Beneficiary", "Mode of Conduction", "Brochure"];
const VAP_CSE_PDFS = ["computer-graphics-programming-cpp", "iot-architecture-and-protocols", "ipr-for-engineers-btech-cse", "programming-in-cpp-btech-aiml", "advanced-computer-network", "ipr-for-engineers-btech-aiml"];
const VAP_CSA_PDFS = ["advanced-java-programming", "advanced-python-programming"];
const vapTable = (heading, rows, files) => ({
  heading,
  compact: true,
  columns: VAP_COLUMNS,
  rows: rows.map((row, index) => [...row.slice(0, 6), view(`vap/${files[index]}.pdf`)]),
});

// ---- Board of Studies ------------------------------------------------------------------
export default {
  usps: {
    heading: "School of Computer Sciences & Engineering – (USPs)",
    items: wordUsps,
    listColumns: 2,
  },

  visionMission: {
    heading: "Vision & Mission",
    groups: [
      {
        heading: "School of Computer Sciences and Engineering",
        body: "Vision: To be one of the most preferred learning place to nurture future global leaders congenial to society.",
        items: [
          "UM1: To be a globally prominent university.",
          "UM2: To provide learning through Cutting Edge Technologies Facilitated by the world class infrastructure to empower our students to converge into capable leaders & responsible citizens bearing high ethical values.",
          "UM3: To be a global leader in education & human development to bloom as a center of excellence in teaching, research & entrepreneurship.",
          "UM4: Be the most preferred choice of students, parents, gardeners, faculty and industry.",
          "UM5: Be in the Best top 10 preferred university in every discipline of education health sciences, engineering and management.",
        ],
      },
      {
        heading: "Department of Computer Science and Engineering",
        body: "Vision: To be a renowned computer science and engineering department for teaching-learning, research and innovation.",
        items: [
          "1: To impart quality technical education.",
          "2: To produce competent computer engineer with high ethics.",
          "3: To apply knowledge and provide solutions to the society and industry.",
        ],
      },
    ],
  },

  team: {
    title: "Our Team",
    heading: "School of Computer Science & Engineering Faculties",
    people: facultyTeam,
    links: [
      { label: "Faculty List A.Y 2024-25", url: "https://www.sandipuniversity.edu.in/computer-science/pdf/Faculty-List-SOCSE_2024-25.pdf" },
      { label: "Faculty List A.Y 2023-24", url: "https://www.sandipuniversity.edu.in/computer-science/pdf/Faculty-List-SOCSE_2023-24.pdf" },
      { label: "Faculty List A.Y 2022-23", url: "https://www.sandipuniversity.edu.in/computer-science/pdf/Faculty-List-SOCSE_2022-23.pdf" },
    ],
  },

  vap: {
    heading: "VAP / Certification",
    tables: [vapTable("Computer Science & Engineering", vapCse, VAP_CSE_PDFS), vapTable("Computer Science & Application", vapCsa, VAP_CSA_PDFS)],
  },

  awards: {
    heading: "Awards",
    tables: [
      {
        heading: "Faculty Awards",
        wide: true,
        columns: ["Sr. No.", "Academic Year", "Faculty Name", "Date of Award", "Award Name", "Awarding Agency Name"],
        rows: facultyAwards,
      },
    ],
  },

  achievements: {
    heading: "Achievements",
    tables: [
      {
        heading: "Faculty Achievements",
        wide: true,
        columns: ["Sr. No.", "Name of Faculty", "Designation", "Awards / Achievement"],
        rows: facultyAchievements,
      },
      ...Object.entries(studentAchievements).map(([year, rows]) => ({
        heading: `Students Achievements – A.Y. ${year}`,
        wide: true,
        columns: ["Sr. No.", "Name of the Student", "Class", "Name of the Event", "Host of the Event", "Date of the Event", "Status"],
        rows,
      })),
    ],
  },

  infrastructure: {
    heading: "Infrastructure",
    categories: INFRA_CATEGORIES.map(([, category]) => category),
    images: infraImages,
  },

  events: {
    type: "eventReports",
    title: "Departmental Events",
    heading: "Departmental Events",
    groups: departmentalEvents,
  },

  board: {
    heading: "Board of Studies",
    tables: [
      {
        heading: "Board of Studies Committee for the Department of Computer Science and Engineering",
        wide: true,
        columns: ["Sr. No.", "Name of Member", "Designation", "Photo"],
        rows: boardCse.map((member, index) => [String(index + 1), member.n, member.d.join("\n"), { image: image(`bos/${member.img}.png`) || true, alt: member.n }]),
      },
    ],
  },

  calendar: {
    title: "Academic Calendar",
    heading: "Academic Calendar 2026-27",
    links: [{ label: "Academic Calendar 2026-27", url: pdf("academic-calendar-2026-27.pdf") }],
  },

  newsletters: {
    heading: "Newsletters",
    links: ["2025-26", "2024-25", "2023-24", "2022-23"].flatMap((year) =>
      [1, 2].map((issue) => ({ label: `Newsletter A.Y. ${year} – Issue ${issue}`, url: pdf(`newsletters/newsletter-${year}-issue-${issue}.pdf`) })),
    ),
  },

  // Questions and answers are the school page's FAQ. The PG Diploma (PGDACC) lines are left out because
  // that programme is no longer listed, and the stray brackets / quote mark in the source text are removed.
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "Which programs does Sandip University’s School of Computer Sciences & Engineering offer?",
        answer:
          "The school runs programs at two levels. At the undergraduate level, there’s a B.Tech in Computer Science & Engineering, with nine specialisations to choose from, including AI & Machine Learning, AI & Data Science, Cloud Technology, and Cyber Security. Students can also choose a BCA or a B.Sc. in Computer Science specialising in AI, ML & VR. For postgraduate study, there’s an M.Tech in CSE with three specialisations, along with an MCA.",
      },
      {
        question: "Which B.Tech CSE specialisation is right for me: core CSE, AI & ML, or Data Science?",
        answer:
          "Not sure what you like yet? Then start with core CSE. It gives you a bit of everything, from coding to databases to networks. AI & ML goes deeper into maths. You’ll learn how apps like YouTube decide what to show you next. If Excel sheets and charts don’t bore you, Data Science might be your thing. Open each program page and go through the subjects once.",
      },
      {
        question: "What is the difference between BCA and B.Tech CSE?",
        answer:
          "The main differences are duration and depth. B.Tech CSE runs for four years and counts as an engineering degree. You don’t just learn to code. Maths, electronics, and the inner workings of a computer are part of it too. BCA takes three years and is more focused on software and applications from day one. B.Tech generally needs PCM in 12th, while BCA is open to a wider range of students. Planning a master’s later? BCA students usually go on to an MCA, and B.Tech graduates to an M.Tech.",
      },
      {
        question: "What is the eligibility for B.Tech CSE admission at Sandip University?",
        answer:
          "Students must study Physics, Chemistry, and Maths in 12th. Then he/she can apply for B.Tech CSE. Your total should be at least 45%. Students from reserved categories can apply with 40%. Have you already completed a diploma? You may be able to skip the first year through lateral entry.",
      },
      {
        question: "Can a non-maths or non-PCM student study computer science at Sandip University?",
        answer:
          "Yes. B. Tech CSE needs PCM, but that isn’t your only route into computers. The school also offers a BCA and a B.Sc. in Computer Science with a specialisation in AI, ML & VR. Students from any stream can apply for the BCA. After that, an MCA can take you further into software and development roles.",
      },
      {
        question: "Which entrance exams are accepted for B.Tech CSE at Sandip University?",
        answer:
          "You can get into B.Tech CSE at Sandip University with either a JEE Main or an MHT-CET score. Didn’t write JEE? That’s fine. Your MHT-CET marks are enough to apply. Just keep an eye on the admission portal so you don’t miss the dates.",
      },
      {
        question: "Is lateral entry available for B.Tech CSE?",
        answer:
          "Yes. The School of CSE takes diploma holders directly into the second year of B.Tech, so you finish in three years instead of four. You’ll need a diploma in any engineering or technology branch with at least 45% marks. If you’re from a reserved category, 40% is enough. B.Sc graduates who studied Maths in 12th can also apply with the same percentage.",
      },
      {
        question: "What is the B.Tech CSE fee at Sandip University for 2026-27?",
        answer:
          "For 2026-27, cost of B.Tech CSE at Sandip University ₹2,05,000. Picking a specialisation like AI & ML or Cloud Technology? The fee could vary a little, so look it up on the fee structure page. Scored well in 12th or won medals in sports? You might get a scholarship that cuts this down quite a bit.",
      },
      {
        question: "How do I apply for admission to the School of CSE?",
        answer:
          "Applying is fully online and takes just a few steps. Go to admission.sandipuniversity.edu.in and fill out the registration form. Select the CSE program you’re interested in, whether that’s B.Tech, BCA, B.Sc or MCA. Keep scans of your mark sheets and a recent colour passport-size photo handy, because you’ll need to upload them. Pay the fee online and your application is done.",
      },
      {
        question: "What are the placement opportunities, and which companies recruit CSE graduates?",
        answer:
          "Placement prep in the School of CSE doesn’t wait till final year. Students attend Python and aptitude training, skill workshops and industry visits well before campus drives start. Some have gone on to join IBM, Oracle, Deloitte, Intel, Amazon, Bosch and Marvell. The university’s placements page has year-wise details.",
      },
      {
        question: "What higher-study options are available after BCA or B.Tech CSE at Sandip University?",
        answer:
          "You can do your master’s without leaving Sandip University. After a BCA, most students go for the MCA. B.Tech CSE graduates can choose an M.Tech in Cloud Technology & Information Security, Full Stack Development & Testing with AI & ML, or Robotic Process Automation. For those interested in research, the university offers a PhD in Computer Science as well.",
      },
    ],
  },
};
