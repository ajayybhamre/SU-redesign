// Course-specific content for: /engineering-technology/mtech-mechanical-engineering
// Sections show in the order they are written here, and become the sidebar list.
// Text is as published on the main site (mtech-mechanical-engineering.php).
// Document links use the PDFs in /public/pdf/mtech-mechanical-engineering.
// A link of "#" is shown as "Coming soon" until its file is available.
// Lab images are the same ones used on the B.Tech Mechanical Engineering page (src/assets/images/mechanical/labs).
import { photosFrom } from "./assetHelpers.js";

const PDF = "/pdf/mtech-mechanical-engineering/";

// Every photo in the Mechanical labs folder (jpg / jpeg / png / webp), in filename order.
const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/mechanical/labs/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }),
  "Mechanical Lab",
);

export default {
  overview: {
    heading: "About M.Tech (Mechanical Engineering)",
    body: [
      "Sandip University’s M.Tech in Mechanical Engineering program is a futuristic postgraduate degree program spanning across two years and four semesters. The program provides students with an advanced understanding of concepts and principles associated with mechanical engineering. It builds upon the knowledge and training students may have obtained at the undergraduate level to transform them into employable professionals.",
      "Mechanical engineers are generally involved in planning, designing, maintaining, and overseeing all operations at the manufacturing level in a business. These professionals are highly skilled and knowledgeable about various machines and its functions. As one of the leading M.Tech in Mechanical Engineering colleges, Sandip University offers a comprehensive course curriculum for this program.",
      "Students learn about Numerical Analysis and Optimisation, Metal Forming Analysis, Principles Of Machine Design, Mechanical Behaviour of Materials, Theory of Elasticity, and Mechatronics and Product Design, to name a few. The curriculum also includes extensive lab work on topics such as Mechanical Measurement, Computer-aided Vehicle Design, Material Behaviour and Vibration, etc.",
      "Sandip University is a dynamic hub of education dedicated towards producing world class mechanical engineers.",
    ],
  },

  courseStructure: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [
      {
        label: "Course Structure – Semester I to IV",
        url: PDF + "course-structure-mtech-mechanical-engineering.pdf",
      },
    ],
  },

  outcomes: {
    title: "PEO, PO, PSO",
    heading: "PEO, PO, PSO",
    groups: [
      {
        heading: "Program Educational Objective (PEOs)",
        items: [
          "PEO1: Proficiency with a strong technological knowledge for analyzing data, formulating, and addressing industrial challenges to achieve effective solutions.",
          "PEO2: Societal development through sustainable practices, addressing global challenges related to energy, environment, and manufacturing.",
          "PEO3: Build successful careers as per the needs of Indian and multinational mechanical industries/companies.",
        ],
      },
      {
        heading: "Programme Outcome (POs)",
        items: [
          "PO1: Identify, formulate, research literature, and analyze complex mechanical engineering problems to arrive at substantiated conclusions.",
          "PO2: Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of information.",
          "PO3: Create, select, and implement suitable techniques, resources, and contemporary engineering and IT tools, such as prediction and modeling, in complex mechanical engineering problems.",
          "PO4: Apply reasoning acquired by the mechanical engineering knowledge to assess societal and safety issues.",
          "PO5: Recognize the need for life-long learning in the broadest context of technological change.",
          "PO6: Comprehend engineering and management principles and apply them in diverse, multidisciplinary environments.",
        ],
      },
      {
        heading: "Programme Specific Outcome (PSO)",
        items: [
          "PSO1: Demonstrate advanced knowledge in core mechanical engineering areas such as mechanics, materials, thermodynamics, fluid mechanics, and manufacturing processes.",
          "PSO2: Manage projects effectively, including planning, organizing resources, and executing tasks within specified constraints.",
          "PSO3: To motivate students to become entrepreneurs.",
        ],
      },
    ],
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        title: "M.Tech (Mechanical Engineering)",
        facts: [
          { label: "Semesters", value: "4" },
          { label: "Years", value: "2" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 75,000 /-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000/-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 85,000/-" },
        eligibility: [
          "Passed Bachelor’s Degree or equivalent in the relevant field.",
          "OR",
          "Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination.",
        ],
      },
    ],
    itemsHeading: "Note:",
    items: [
      "Admission Form and Prospectus Rs. 1000/- (One Time).",
      "Caution Money Rs. 1000/-",
      "Hostel Fees Rs. 1,10,000/- per annum + 5000 (Deposit Rs 5, 000 at the time of Admission only on refundable basis) Minimum 4 Occupancy",
      "Transportation Fees as applicable based on Route and Pick Up Point.",
      "Uniform Cost Rs. 6000/-",
    ],
  },

  labs: {
    heading: "Lab Facility",
    images: labPhotos.map(({ src, alt }) => ({ alt, image: src })),
  },

  career: {
    heading: "Career Opportunities in M.Tech Mechanical Engineering",
    cards: [
      {
        title: "Mechanical Engineer",
        description: "Production engineers are involved in the production processes within an organisation and are responsible for allocating relevant resources to ensure that they are used efficiently.",
      },
      {
        title: "Production Engineer",
        description: "Mechanical design engineers create new designs and test prototypes of various machines, tools, and robotic sensors, while also improving existing designs to improve its efficiency.",
      },
      {
        title: "Defence Mechanical Engineer",
        description: "Defence mechanical engineers are professionals who primarily work in the defence sector where they design, plan, and produce machines and equipment used in war.",
      },
      {
        title: "Machine Analyst",
        description: "Machine analysts are recruited by organisations to analyse the machines and resources used in the manufacturing process to ensure their efficiency and boost productivity.",
      },
    ],
  },
};
