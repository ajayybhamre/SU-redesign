// Content for /schools/science/msc-mathematics  (M.Sc. (Mathematics))
// Migrated from https://www.sandipuniversity.edu.in/science/msc-mathematics.php (scraped content.txt: msc-mathematics).
//
// Assets: syllabus PDF in src/assets/pdfs/programs/msc-mathematics/course-structure.pdf; CO PDF in
//   src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no lab photos (placeholder); no achievements (placeholder); no Board of
//   Studies data (placeholder). Notes: Overview says 'undergraduate curriculum' in an M.Sc. page (kept as source);
//   PO10 text duplicated from PO9.

import courseStructure from "../../../../assets/pdfs/programs/msc-mathematics/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

export default {
  overview: {
    body: "The Department of Mathematics was established at the Sandip School of Science in 2016 with the aim of training individuals towards research and teaching in advanced fields of mathematics. The Faculty has well-qualified and dedicated faculty members who guide and serve the student community. Mathematics is generally applicable to multiple fields in various industries, so there are always plenty of employment opportunities for professionals with this educational background. This undergraduate curriculum is more student-oriented and focuses on Outcome-Based Education (OBE) patterns, with the flexibility to modify and update the course curriculum according to the needs and requirements of society and industry.. The Faculty of Mathematics is considered one of the most vibrant science departments in the university. The Department of Mathematics also teaches applied and advanced mathematics at undergraduate and postgraduate levels in engineering, biotechnology, life sciences, pharmacy, business administration, and computer applications.",
  },

  syllabus: {
    links: [
      { label: "Curriculum", url: courseStructure },
    ],
  },

  outcomes: {
    groups: [
      {
        heading: "Programme Educational Objectives (PEOs)",
        items: [
          "PEO1: A student should get adequate exposure to global and local concerns so as to explore many aspects of Mathematical Sciences.",
          "PEO2: A student should be able to write necessary algorithms and programs in different languages as per the need of the industry",
          "PEO3: Reflecting the broad nature of the subject and developing mathematical tools for continuing further study in various fields of science.",
          "PEO4: Enhancing students’ overall development and to equip them with mathematical modelling abilities, problem solving skill, creative talent and power of communication necessary for various kinds of employment.",
          "PEO5: To apply knowledge of Mathematics in all the fields of learning including higher research and extensions.",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Apply knowledge of mathematics and computer science in practice.",
          "PO2: Identify, critically analyze, formulate and solve problems with comprehensive knowledge in the area of specialization.",
          "PO3: To learn concepts in Number theory that are useful in Cryptography related to the advanced area of research namely Network security.",
          "PO4: An ability to devise and conduct experiments, interpret data and provide well informed conclusions.",
          "PO5: To function professionally with ethical responsibility as an individual as well as in multidisciplinary teams with positive attitude.",
          "PO6: To contribute by research and innovation to solve real life problems and to communicate effectively.",
          "PO7: An ability to appreciate the importance of goal setting and to recognize the need for life-long reflective learning.",
          "PO8: Communicate effectively through soft skills, report writing, documentation and effective presentations.",
          "PO9: Perform as an individual and as a member or leader in diverse teams in multidisciplinary settings.",
          "PO10: Engage in independent and lifelong learning in the broadest context of science and technological changes. Perform as an individual and as a member or leader in diverse teams in multidisciplinary settings.",
          "PO11: Enhance and adopt skills required for higher order employment or jobs through activities such as seminar, dissertation, workshops and conferences.",
          "PO12: Successfully crack the national and international level competitive examinations.",
          "PO13: Apply and implement mathematical/ statistical tools to analyze the data.",
        ],
      },
    ],
    cta: {
      label: "Download Course Outcomes (COs)",
      url: courseOutcomes,
    },
  },

  fees: {
    tables: {
      PG: {
        facts: [
          { label: "Duration", value: "2 Years / 4 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹12,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹19,000 / year" },
        ],
        eligibility: "B.Sc. Mathematics / General B.Sc. with Mathematics as one of the major subjects / B.E. / B.Tech with aggregate 50% for general category or & 45 % for SC / ST / OBC",
      },
    },
    notes: [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 deposit (at the time of admission only, refundable; minimum 4 occupancy).",
      "Transportation Fees as applicable, based on route and pick-up point.",
      "Uniform Cost ₹6,000/-.",
    ],
  },

  labs: {
    body: "Laboratory details will be updated soon.",
  },

  achievement: {
    body: "Achievement details will be updated soon.",
  },

  career: {
    cards: [
      { title: "Mathematician", description: "Mathematicians use mathematical tools like numbers, formulas, statistics and relevant data to solve mathematical problems. They help businesses define accurate business models with the help of mathematics." },
      { title: "Data Scientist", description: "Data scientists are professionals who interpret large quantities of complicated data to collect valuable insights to help a business understand customers and the market, and run an efficient business that can yield profits." },
      { title: "Statistician", description: "Statisticians apply statistical knowledge, along with other relevant data, to reach conclusions regarding various topics. They are employed by public and private sector companies to help businesses with decision-making processes and yield positive results." },
      { title: "Investment Analyst", description: "Investment analysts conduct in-depth market research to understand the financial market as accurately as possible. They then utilise their knowledge to help investors make an informed decision regarding their investment portfolio by understanding all the underlying risks and benefits." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
