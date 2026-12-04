// Content for /schools/science/bsc-computational-mathematics-data-science  (B.Sc. (Computational Mathematics & Data
//   Science))
// Migrated from https://www.sandipuniversity.edu.in/science/bsc-mathematics.php (scraped content.txt:
//   bsc-computational-mathematics-data-science).
//
// Assets: syllabus PDF in src/assets/pdfs/programs/bsc-computational-mathematics-data-science/course-structure.pdf;
//   CO PDF in src/assets/pdfs/programs/science/course-outcomes.pdf.
// Source gaps: no hero image or tagline; no lab photos (placeholder); no achievements (placeholder); no Board of
//   Studies data (placeholder). Notes: PO text is the generic engineering PO list; the source repeats PO10/PO11
//   'Communication' and has 13 POs. Career card titled Statistician describes quantitative researchers (kept as in
//   source).

import courseStructure from "../../../../assets/pdfs/programs/bsc-computational-mathematics-data-science/course-structure.pdf";
import courseOutcomes from "../../../../assets/pdfs/programs/science/course-outcomes.pdf";

export default {
  overview: {
    body: "Sandip University’s B.Sc. in Computational Mathematics and Data Science program is a comprehensive three-year undergraduate program spread across six semesters. Each semester combines the practical applications of computational mathematics with the fundamentals of data science. This program includes topics relevant to data science such as Artificial Intelligence (AI) and Machine Learning. The course is structured to prepare students to pursue advanced study in this field, or work as knowledgeable and skilled professionals in diverse industries. The main focus of this program is on the various applications of quantitative skills that can help students build a bright career scope in the relevant field. As one of the top private colleges in Maharashtra, Sandip University’s campus is equipped with the latest infrastructure and tools to help students transform into independent thinkers and scientists. The department is committed to exceptional training and providing ample research avenues to interested students. B.Sc. in Computational Mathematics & Data Science is the right program for you if you wish to explore a career in a practical and futuristic scientific field. The applications of computational mathematics and data science are vast, guaranteeing a dynamic career scope in this field.",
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
          "PEO1: To provide student’s knowledge and insight in Mathematics so that they can work as mathematical professional.",
          "PEO2: To prepare the students for higher studies and do research.",
          "PEO3: To provide students with knowledge and capability in formulating & analysis of mathematical models in real life application.",
          "PEO4: To introduce the fundamentals of mathematics to students and strength the student’s logical and analytical ability.",
          "PEO5: To develop teaching skills, subject knowledge in the course of their study which will help them to shine in various fields including Education, IT etc.",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1: Engineering Knowledge Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.",
          "PO2: Problem Analysis Identify, formulate, review research literature, and analyse complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences and engineering sciences.",
          "PO3: Design /Development of Solutions Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations.",
          "PO4: Conduct Investigations of Complex Problems Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions for complex problems.",
          "PO5: Modern Tool Usage Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modelling to complex engineering activities with an understanding of the limitations.",
          "PO6: The Engineer and Society Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.",
          "PO7: Environment and Sustainability understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.",
          "PO8: Ethics Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.",
          "PO9: Individual and Team Work Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.",
          "PO10: Communication Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.",
          "PO11: Communication Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.",
          "PO12: Project Management and Finance Demonstrate knowledge and understanding of the engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.",
          "PO13: Life-long Learning – Recognize the need for, and have the preparation and ability to engage in independent and lifelong learning in the broadest context of technological change.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: Understand the mathematical concepts and application in the field of algebra / analysis, statistic, manifolds, relativity & astrophysics.",
          "PSO2: For (B.Sc) -: Get jobs in public / private sectors and pursuing higher studies at national and international level.",
          "PSO3: To apply knowledge of Mathematics in all the fields of learning including higher research and extensions.",
          "PSO4: To provide a systematic understanding of the concepts and theories of mathematics and analyze the situations.",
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
      UG: {
        facts: [
          { label: "Duration", value: "3 Years / 6 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹38,000 / year" },
          { label: "Special Fees", value: "₹7,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹45,000 / year" },
        ],
        eligibility: "10 + 2 with Mathematics as compulsory subject and 40% & 45% aggregate percentage for reserved category and general category respectively",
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
      { title: "Data Operations Scientist", description: "Data operations scientists drive and facilitate target operating model changes, identify risk and manage it efficiently, facilitate automation through analytics and visualisation tools, and manage a project." },
      { title: "Quantitative Mathematician", description: "Quantitative mathematicians are recruited to apply maths and statistics to predict financial risk and manage the risk efficiently, while implementing quantitative mathematical models to facilitate better business decisions." },
      { title: "Statistician", description: "Quantitative researchers are professionals who design quantitative strategies that a business can adopt to conduct relevant research to drive positive business and management decisions for the betterment of the organisation." },
      { title: "AI Consultant", description: "An AI consultant uses advanced data science tools and quantitative mathematical applications to design AI models that can be used to optimise business operations, develop unique software, and dissect raw data efficiently." },
    ],
  },

  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
