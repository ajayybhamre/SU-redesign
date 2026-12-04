// Content for /schools/engineering-technology/b-plan
// Migrated from https://www.sandipuniversity.edu.in/engineering-technology/bachelor-of-Planning.php
//
// Images: src/assets/images/programs/bplan/ (hero, labs, board).
// PDFs: src/assets/pdfs/programs/bplan/. The Table 8.4 eligibility PDF was not in the
// scraped set, so it still points at the live site.

import { photosFrom } from "./assetHelpers.js";
import hero from "../../../../assets/images/programs/bplan/hero/b.plan-under-deaprtment-of-urban-planning.jpg";
import board1 from "../../../../assets/images/programs/bplan/board/bp1.png";
import board2 from "../../../../assets/images/programs/bplan/board/bp2.png";
import board3 from "../../../../assets/images/programs/bplan/board/bp3.png";
import board4 from "../../../../assets/images/programs/bplan/board/bp4.png";
import curriculum from "../../../../assets/pdfs/programs/bplan/bplan.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/bplan/labs/*.jpg", { eager: true, import: "default" }),
  "Hydraulics Laboratory",
);

export default {
  hero: {
    image: hero,
    tagline: "Shape sustainable cities through urban, regional and infrastructural planning.",
  },

  overview: {
    body: "Bachelor of Planning (B.Plan) is an undergraduate degree program spanning four years and eight semesters, focused on training students in sustainable urban planning, infrastructural planning and design, and regional planning. The goal is to transform students into skilled professionals who can manage and plan land use, urban housing, and modern transportation. The program is designed in consultation with leading industry experts and town planning officials.",
    items: [
      "Focus on sustainable urban and regional planning",
      "Designed with industry experts and town planning officials",
      "Skill-building for land use, housing and transportation planning",
      "Prepares graduates for futuristic, environmentally responsible urban leadership",
    ],
  },

  syllabus: {
    body: "Curriculum structure for the Bachelor of Planning programme.",
    links: [
      { label: "Curriculum Structure", url: curriculum },
      { label: "Eligibility Table 8.4", url: "https://www.sandipuniversity.edu.in/8.4_Planning.pdf" },
    ],
  },

  outcomes: {
    groups: [
      {
        heading: "Programme Educational Objectives (PEOs)",
        items: [
          "PEO1: Professional Competence — Graduates will apply knowledge of planning theories, spatial analysis, and planning tools to address urban and regional development challenges in professional practice.",
          "PEO2: Sustainable and Inclusive Development — Graduates will contribute to sustainable, resilient, and inclusive urban and regional development by integrating environmental, social, economic, and technological considerations in planning solutions.",
          "PEO3: Innovation and Leadership — Graduates will demonstrate leadership, innovation, and entrepreneurial skills in planning practice, research, and policy development using modern technologies.",
          "PEO4: Ethics and Lifelong Learning — Graduates will practice professional ethics, social responsibility, and continuous learning to adapt to emerging challenges and technologies in planning and development.",
        ],
      },
      {
        heading: "Programme Outcomes (POs)",
        items: [
          "PO1 – Planning Knowledge: Apply knowledge of mathematics, environmental science, computing, and planning fundamentals to solve complex urban and regional planning problems.",
          "PO2 – Problem Analysis: Identify, formulate, review research literature, and analyze complex planning problems to reach evidence-based conclusions with consideration for sustainable development.",
          "PO3 – Planning Design and Development: Design creative and practical planning solutions and develop plans, policies, and strategies addressing public health, safety, environmental sustainability, and societal needs.",
          "PO4 – Investigation of Planning Problems: Conduct investigations of planning problems using research-based methods, surveys, spatial analysis, modelling, and data interpretation to provide valid conclusions.",
          "PO5 – Planning Tools Usage: Create, select, and apply appropriate techniques, resources, and modern planning tools including GIS, CAD, remote sensing, and urban modelling while recognizing their limitations.",
          "PO6 – Planner and Society: Analyze societal, environmental, economic, and legal impacts of planning decisions and ensure sustainable and responsible urban development.",
          "PO7 – Ethics: Apply ethical principles, professional standards, and legal regulations in planning practice while respecting diversity, inclusion, and public welfare.",
          "PO8 – Individual and Team Work: Function effectively as an individual and as a member or leader in multidisciplinary teams involved in planning and development projects.",
          "PO9 – Communication: Communicate effectively with professionals, stakeholders, and communities through reports, maps, presentations, and participatory planning processes.",
          "PO10 – Project Management and Finance: Apply knowledge of project management, urban economics, and financial planning to manage planning projects in multidisciplinary environments.",
          "PO11 – Lifelong Learning: Recognize the need for lifelong learning, adaptability to emerging technologies, and critical thinking in the evolving field of urban and regional planning.",
        ],
      },
      {
        heading: "Programme Specific Outcomes (PSOs)",
        items: [
          "PSO1: Spatial Planning and Policy Development — Graduates will be able to prepare and evaluate urban, regional, and infrastructure development plans using planning principles, policies, and regulatory frameworks.",
          "PSO2: Planning Technologies and Analytical Tools — Graduates will be able to apply modern planning tools such as GIS, remote sensing, spatial modelling, and data analytics for planning analysis and decision-making.",
          "PSO3: Sustainable Urban Development and Management — Graduates will be able to design sustainable, resilient, and inclusive urban environments through effective planning of land use, transportation, housing, infrastructure, and environmental management.",
        ],
      },
    ],
  },

  fees: {
    tables: {
      "UG": {
        facts: [
          { label: "Duration", value: "4 Years / 8 Sem" },
          { label: "Mode", value: "Semester" },
          { label: "Academic Fees", value: "₹90,000 / year" },
          { label: "Special Fees", value: "₹10,000 / year", note: "Incl. Library & Examination Fees" },
          { label: "Total Fees", value: "₹1,00,000 / year" },
        ],
        eligibility:
          "Candidates must have completed the 10+2 examination from a recognized board with Mathematics as a compulsory subject, along with other subjects as specified in Table 8.4, and must have secured at least 45% marks in the qualifying examination (40% for reserved categories). OR passed D.Voc stream in the same or an allied sector.",
      },
    },
    notes: [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 refundable deposit (minimum 4 occupancy).",
      "Transportation Fees as applicable, based on route and pick-up point.",
      "Uniform Cost ₹6,000/-.",
    ],
  },

  labs: {
    body: "The B.Plan programme shares laboratory infrastructure with the Civil Engineering department, including the Hydraulics Laboratory, supporting practical training relevant to planning and infrastructure design.",
    images: labPhotos,
  },

  career: {
    body: "B.Plan graduates can pursue careers shaping sustainable, well-planned urban and regional environments.",
    cards: [
      { title: "Urban Planner", description: "Designs and regulates land use to help communities improve through efficient housing, infrastructure, transportation, and modern amenities." },
      { title: "Environmental Planner", description: "Oversees the environmental impact of urban planning projects, ensuring compliance with environmental policies, regulations, and laws." },
      { title: "Transportation Planner", description: "Develops different modes of transportation like roadways, railways, and other modern infrastructure that streamline transportation in urban areas." },
      { title: "Housing Planner", description: "Works with urban planners to develop affordable and reliable housing projects, facilitating sustainable and thriving communities." },
    ],
  },

  board: {
    table: {
      columns: ["Photo", "Name", "Designation / Organization"],
      rows: [
        [{ src: board1, alt: "Dr. Chetan Patel" }, "Dr. Chetan Patel", "Associate Professor, Urban Planning Section, DoCE, SVNIT Surat"],
        [{ src: board2, alt: "Dr. Pratap Raval" }, "Dr. Pratap Raval", "Rtd. Professor, COEP; Senior International Consultant – Urban Development Specialist, Smart Cities & Climate Resilience Domain Expert"],
        [{ src: board3, alt: "Mr. Ashish Pandey" }, "Mr. Ashish Pandey", "Innovation Lead, Atal Innovation Mission (AIM), NITI Aayog"],
        [{ src: board4, alt: "Mr. Vikrant Nikam" }, "Mr. Vikrant Nikam", "GIS Expert & Consultant"],
      ],
    },
  },
};
