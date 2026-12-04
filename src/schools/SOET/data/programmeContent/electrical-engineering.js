// Course-specific content for: /engineering-technology/btech-electrical-engineering
// Sections show in the order they are written here, and become the sidebar list.
// Text is as published on the main site. Document links use the PDFs in /public/pdf/electrical.
// A link of "#" is shown as "Coming soon" until its file is available.
import basicElectricalLab from "../../../../assets/images/electrical/labs/basic-electrical-lab.jpg";
import basicElectronicsLab from "../../../../assets/images/electrical/labs/basic-electronics-lab.jpg";
import electricalMachineLab from "../../../../assets/images/electrical/labs/electrical-machine-lab.jpg";
import cutViewMotor from "../../../../assets/images/electrical/labs/cut-view-dc-ac-motor.jpg";
import measurementLab from "../../../../assets/images/electrical/labs/measurement-instrumentation-lab.jpg";
import controlSystemLab from "../../../../assets/images/electrical/labs/control-system-lab.jpg";
import powerElectronicsLab from "../../../../assets/images/electrical/labs/power-electronics-lab.jpg";
import powerSystemLab from "../../../../assets/images/electrical/labs/power-system-lab.jpg";
import switchgearLab from "../../../../assets/images/electrical/labs/switchgear-protection-lab.jpg";
import plcLab from "../../../../assets/images/electrical/labs/plc-power-system-lab.jpg";
import hvLab from "../../../../assets/images/electrical/labs/hv-lab-equipment.jpg";
import microcontrollerEmbeddedLab from "../../../../assets/images/electrical/labs/microcontroller-embedded-lab.jpg";
import microcontrollerLab from "../../../../assets/images/electrical/labs/microcontroller-lab.jpg";
import communicationLab1 from "../../../../assets/images/electrical/labs/communication-lab-1.jpg";
import communicationLab2 from "../../../../assets/images/electrical/labs/communication-lab-2.jpg";
import computerCenter from "../../../../assets/images/electrical/labs/computer-center.jpg";
import pramodShendge from "../../../../assets/images/electrical/bos/pramod-shendge.png";
import rajaramUgale from "../../../../assets/images/electrical/bos/rajaram-ugale.png";
import deepakKadam from "../../../../assets/images/electrical/bos/deepak-kadam.png";
import rahulPatil from "../../../../assets/images/electrical/bos/rahul-patil.png";
import charansinghIngle from "../../../../assets/images/electrical/bos/charansingh-ingle.png";
import manasiDeore from "../../../../assets/images/electrical/bos/manasi-deore.png";

const FEE_TABLE_LINKS = [
  { text: "as per table 8.4", url: "/pdf/soet-fees/table-8-4.pdf" },
  { text: "Refer table 1.10 of Appendix-1", url: "/pdf/soet-fees/table-1-10.pdf" },
];

export default {
  overview: {
    heading: "About Electrical Engineering",
    body: [
      "Sandip University’s Department of Electrical Engineering has all the hallmarks of futuristic learning and training in the field of electrical engineering. As one of the top electrical engineering colleges in Maharashtra, Sandip University understands the current and future requirements of the industry. Hence, the B.Tech in Electrical Engineering program offered at the Department of Electrical Engineering is cutting-edge, skill-intensive, and helps students grasp the principles of electrical engineering.",
      "Students are strategically trained through a robust curriculum infused with value addition and global certification programs to build technical and soft skills. Practical applications of electrical engineering are demonstrated in high-tech labs with the latest equipment. Highly experienced faculty members holding qualifications from IITs and NITs mentor students to become skilled professionals that can integrate themselves into the electrical engineering industry.",
      "Compulsory internships are a feature of the electrical engineering programs at Sandip University to help students smoothly transition from campus to corporate setting with ease. 100% placement opportunities are available to students so that they can build a global career in electrical engineering. Over 150 placement partners and industry captains participate in Sandip University’s campus placement drives to recruit freshers upon graduation.",
    ],
    itemsHeading: "Key Features of the Program at Sandip University",
    items: [
      "Industry-relevant curriculum",
      "Value addition and global certification programs",
      "Research-based and project-based training",
      "Futuristic labs equipped with latest tech",
      "Compulsory internship programs",
      "100% placement assistance",
    ],
  },

  syllabus: {
    heading: "Syllabus",
    table: {
      wide: true,
      headGroups: [
        { label: "Second Year B.TECH", span: 2 },
        { label: "Third Year B.TECH", span: 2 },
        { label: "Final Year B.TECH", span: 2 },
      ],
      columns: ["SEM-III", "SEM-IV", "SEM-V", "SEM-VI", "SEM-VII", "SEM-VIII"],
      rows: [
        [
          { label: "Structure and Syllabus", url: "/pdf/electrical/sem-3-syllabus.pdf" },
          "–",
          { label: "Structure and Syllabus", url: "/pdf/electrical/sem-5-syllabus.pdf" },
          "–",
          { label: "Structure and Syllabus", url: "/pdf/electrical/sem-7-syllabus.pdf" },
          "–",
        ],
      ],
    },
  },

  outcomes: {
    heading: "PEO,PO,PSO,CO",
    groups: [
      {
        heading: "Program Educational Objective (PEOs)",
        items: [
          "PEO1: Graduates of the programme will have a solid foundation in mathematics, science, humanity, environment and engineering fundamentals.",
          "PEO2: Graduates will possess diversified professional skills for successful career with wider electrical engineering concepts so as to comprehend, simulate, analyze, design, solve, draw inferences, realize and foster creativity, innovation and research to excel in technical field.",
          "PEO3: Graduates of the programme will have contributing to inculcate ethical practices, communicating, planning, enhancement of employability, success in competitive examinations, and leading to entrepreneurship development for life-long learning.",
          "PEO4: Graduates of the programme will have capability to relate engineering issues to socio-economic context with multidisciplinary approach to address the problem of real world.",
        ],
      },
      {
        heading: "Programme Outcome (POs)",
        items: [
          "PO1: Engineering Knowledge: Apply knowledge of mathematics, natural science, computing,engineering fundamentals and an engineering specialization as specified in WK1 to WK4 respectively to develop to the solution of complex engineering problems.",
          "PO2: Problem Analysis: Identify, formulate, review research literature and analyze complex engineering problems reaching substantiated conclusions with consideration for sustainable development. (WK1 to WK4)",
          "PO3: Design/Development of Solutions: Design creative solutions for complex engineering problems and design/develop systems/components/processes to meet identified needs with consideration for the public health and safety, whole-life cost, net zero carbon, culture , society and environment as required. (WK5)",
          "PO4: Conduct Investigations of Complex Problems: Conduct investigations of complex engineering problems using research-based knowledge including design of experiments,modelling, analysis & interpretation of data to provide valid conclusions. (WK8).",
          "PO5: Engineering Tool Usage: Create, select and apply appropriate techniques, resources and modern engineering & IT tools, including prediction and modelling recognizing their limitations to solve complex engineering problems. (WK2 and WK6)",
          "PO6: The Engineer and The World: Analyze and evaluate societal and environmental aspects while solving complex engineering problems for its impact on sustainability with reference to economy, health, safety, legal framework, culture and environment. (WK1, WK5, and WK7).",
          "PO7: Ethics: Apply ethical principles and commit to professional ethics, human values, diversity and inclusion; adhere to national & international laws. (WK9)",
          "PO8: Individual and Collaborative Team work: Function effectively as an individual, and as a member or leader in diverse/multi-disciplinary teams.",
          "PO9: Communication: Communicate effectively and inclusively within the engineering community and society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations considering cultural, language, and learning differences",
          "PO10: Project Management and Finance: Apply knowledge and understanding of engineering management principles and economic decision-making and apply these to one’s own work, as a member and leader in a team, and to manage projects and in multidisciplinary environments.",
          "PO11: Life-Long Learning: Recognize the need for, and have the preparation and ability for i) independent and life-long learning ii) adaptability to new and emerging technologies and iii) critical thinking in the broadest context of technological change. (WK8)",
        ],
      },
      {
        heading: "Programme Specific Outcome (PSO)",
        items: [
          "PSO1: Ability to sustain in handling complex electrical engineering problem of industry and society with latest technology in power system simulation, power quality and control systems.",
          "PSO2: Ability to optimize conventional and nonconventional energy sources for benefit of industry and society in all respect and capable to innovate and do the research accordingly.",
          "PSO3: Demonstrate proficiency in analyzing, designing, and implementing efficient and sustainable electrical power systems, while considering environmental and economic factors, to meet the evolving needs of modern society.",
        ],
      },
    ],
    cta: { label: "Download CO'S", url: "/pdf/electrical/course-outcomes-electrical-engineering.pdf" },
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        group: "School of Engineering & Technology (UG)",
        title: "B.Tech (Electrical Engineering)",
        facts: [
          { label: "Semesters", value: "8" },
          { label: "Years", value: "4" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 80,000 /-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 90,000/-" },
        linkWords: FEE_TABLE_LINKS,
        eligibility: [
          "Passed 10+2 examination with Physics/ Mathematics / Chemistry/ Computer Science/ Electronics/ Information Technology/ Biology/ Informatics Practices/ Biotechnology/ Technical Vocational subject/ Agriculture/ Engineering Graphics/ Business Studies/ Entrepreneurship as per table 8.4 Agriculture stream (for Agriculture Engineering) Obtained at least 45% marks (40% marks in case of candidates belonging to reserved category) in the above subjects taken together",
          "OR",
          "Passed min. 3 years Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) subject to vacancies in the First Year, in case the vacancies at lateral entry are exhausted. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing, etc., for the students coming from diverse backgrounds to prepare Level playing field and desired learning outcomes of the programme).",
        ],
      },
      {
        group: "School of Engineering & Technology (UG-Lateral Entry)",
        title: "B.Tech (Electrical Engineering)",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 80,000 /-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 90,000/-" },
        linkWords: FEE_TABLE_LINKS,
        eligibility: [
          "Passed Minimum Three years/Two years (Lateral Entry) Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) in Any branch of Engineering and Technology.",
          "OR",
          "Passed B.Sc Degree from recognised University as defined by UGC, with at least 45% marks (40% marks in case of candidates belonging to reserved category) and passed 10+2 examination with Mathematics as a subject.",
          "OR",
          "Passed D.Voc. Stream in the same or allied sector. (The Universities will offer suitable bridge courses such as Mathematics,Physics,Engineering drawing etc, for the students coming from diverse backgrounds to achieve desired learning outcomes of the programme) Refer table 1.10 of Appendix-1",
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
    images: [
      { alt: "Basic Electrical Lab", image: basicElectricalLab },
      { alt: "Basic Electronics Lab", image: basicElectronicsLab },
      { alt: "Electrical Machine Lab", image: electricalMachineLab },
      { alt: "Cut View DC and AC Motor", image: cutViewMotor },
      { alt: "Measurement and Instrumentation Lab", image: measurementLab },
      { alt: "Control System Lab", image: controlSystemLab },
      { alt: "Power Electronics Lab", image: powerElectronicsLab },
      { alt: "Power System Lab", image: powerSystemLab },
      { alt: "Switchgear and Protection Lab", image: switchgearLab },
      { alt: "PLC and Power System Lab", image: plcLab },
      { alt: "High Voltage Lab Equipment", image: hvLab },
      { alt: "Microcontroller and Embedded Lab", image: microcontrollerEmbeddedLab },
      { alt: "Microcontroller Lab", image: microcontrollerLab },
      { alt: "Communication Lab", image: communicationLab1 },
      { alt: "Communication Lab", image: communicationLab2 },
      { alt: "Computer Center", image: computerCenter },
    ],
  },

  achievement: {
    heading: "Achievements",
    tables: [
      {
        heading: "Faculty Achievements",
        wide: true,
        columns: ["Sr. No.", "Name of Dept.", "Name Of Faculty", "Details"],
        rows: [
          ["1.", "Electrical Engineering Department", "Dr. Prakash G. Burade", "Headed International Conference as Chairperson at Chennai, Arsu College of Engineering Tamil Nadu Best Reviewer by Elsevier, Nuclear Technology"],
          ["2.", "Electrical Engineering Department", "Dr. Rahul Agrawal", "First PhD Scholar Completed her PhD at Sandip University. Under the guidance of Dr. Rahul Agrawal."],
          ["3.", "Electrical Engineering Department", "Dr. Mangesh Nikose", "Wasan E-Mobility Consultancy, Principal Investigator.\nElectrical Panel Design Consultancy, Principal Investigator."],
          ["4.", "Electrical Engineering Department", "Dr. Yogesh Pahariya", "Headed International Conference as Chairperson at Nagpur, Maharashtra. Published Australian Patent “THE SMART ENERGY GRID MANAGEMENT SYSTEM.”"],
          ["5.", "Electrical Engineering Department", "Mr. Harshal Shelar", "Handled Insight 2K22, SOET, SUN"],
          ["6.", "Electrical Engineering Department", "Mr. Harshal Chaughule", "Best Faculty of Department- 2018-19. Was invited as a chairperson for NMSE 2018, a Three Days National Level Conference on ‘Advances in Materials Science and Engineering for Societal Applications - NMSE 2018’ at Coimbatore, Tamil Nadu, India."],
        ],
      },
      {
        heading: "Students Achievements",
        columns: ["Sr. No.", "Specialization", "Name Of Student", "CGPA"],
        rows: [
          ["1.", "B.Tech EE", "Mr. Harshad Ukar", "9.2 CGPA"],
          ["2.", "B.Tech EE", "Ms. Vaishnavi Pardeshi", "9.1 CGPA"],
          ["3.", "B.Tech EE", "Ms. Revati Patil", "9.0 CGPA"],
          ["4.", "B.Tech EE", "Mr. Satyam Antapurkar", "8.8 CGPA"],
          ["5.", "B.Tech EE", "Mr. Sarvesh Kapse", "8.77 CGPA"],
          ["6.", "M.Tech EPS", "Ms. Rutika Abhang", "8.4 CGPA"],
          ["7.", "M.Tech EPS", "Ms. Poonam Mathpati", "8.41 CGPA"],
          ["8.", "M.Tech EPS", "Ms. Gauri Nambiar", "8.50 CGPA"],
          ["9.", "M.Tech EPS", "Ms. Pooja Pagare", "8.46 CGPA"],
        ],
      },
    ],
  },

  career: {
    heading: "Career Opportunities in Electrical Engineering",
    cards: [
      {
        title: "Electrical Engineer",
        description: "Electrical engineers are tasked with designing, developing, testing, and manufacturing electrical systems and equipment across different industries like power generation, aerospace, transportation, etc.",
      },
      {
        title: "Design Engineer",
        description: "A design engineer is responsible for designing and innovating products as per the needs of the consumer and based on latest industry standards. They design prototypes, test them, and are also involved in the manufacturing process.",
      },
      {
        title: "Project Manager",
        description: "A project manager in the electrical engineering industry oversees the designing, testing, manufacturing, and trouble-shooting aspect of a particular project. They have to manage a team and ensure the timely completion of a project.",
      },
      {
        title: "Test Engineer",
        description: "A test engineer in electrical engineering has to conduct comprehensive and extensive tests on electrical components to ensure that they are working up to the mark and do not have any manufacturing or designing glitch.",
      },
    ],
  },

  faculty: {
    title: "Faculties",
    heading: "Faculties",
    links: [{ label: "List of Faculties (2026-27)", url: "/pdf/electrical/faculty-2026-27.pdf" }],
  },

  board: {
    heading: "Board of Studies",
    table: {
      wide: true,
      columns: ["Sr. No.", "Name", "Designation / Organization", "Photo"],
      rows: [
        ["1", "Dr. Pramod D Shendge", "Associate Professor & HoD, I&CED, COEP Technological University, Pune", { image: pramodShendge, alt: "Dr. Pramod D Shendge" }],
        ["2", "Dr. Rajaram T Ugale", "Assistant Professor & HoD, EED, COEP Technological University, Pune", { image: rajaramUgale, alt: "Dr. Rajaram T Ugale" }],
        ["3", "Dr. Deepak P Kadam", "Professor & Head, MET Nashik", { image: deepakKadam, alt: "Dr. Deepak P Kadam" }],
        ["4", "Mr. Rahul Patil", "Sr. Manager R&D GIS, Crompton Greaves Ltd. Nashik", { image: rahulPatil, alt: "Mr. Rahul Patil" }],
        ["5", "Mr. Charansingh U. Ingle", "Deputy Executive Engineer, MSEDL, Sinner, Nashik", { image: charansinghIngle, alt: "Mr. Charansingh U. Ingle" }],
        ["6", "Mrs. Manasi A Deore", "Senior Executive, CG Power and Industrial Solutions Ltd., Ambad", { image: manasiDeore, alt: "Mrs. Manasi A Deore" }],
      ],
    },
  },

  events: {
    title: "Event Report",
    heading: "Events Report",
    accordion: [
      {
        question: "A.Y 2026-27",
        links: [
          { label: "Event Report Regarding Permission for Industrial Visit at Huphen Fabricators Pvt. Ltd. Ambad MIDC Nashik", url: "/pdf/electrical/events/industrial-visit-huphen-fabricators.pdf" },
          { label: "Event Report Engineers day celebration", url: "/pdf/electrical/events/engineers-day-celebration.pdf" },
          { label: "Event Report LinkedIn Profile Creation Drive", url: "/pdf/electrical/events/linkedin-profile-creation-drive.pdf" },
          { label: "Event Report Teachers day celebration", url: "/pdf/electrical/events/teachers-day-celebration.pdf" },
          { label: "Event Report Tree Plantation Drive", url: "/pdf/electrical/events/tree-plantation-drive.pdf" },
          { label: "Event Report Placement Talk", url: "/pdf/electrical/events/placement-talk.pdf" },
          { label: "Event Report Induction Programme for DSE Students", url: "/pdf/electrical/events/induction-programme-dse-students.pdf" },
          { label: "Event Report Guest Lecture on Future trends in EE", url: "/pdf/electrical/events/guest-lecture-future-trends-ee.pdf" },
          { label: "Event Report Expert Lecture on Technical Report Writing", url: "/pdf/electrical/events/expert-lecture-technical-report-writing.pdf" },
          { label: "Event Report Capstone Project Review1", url: "/pdf/electrical/events/capstone-project-review-1.pdf" },
          { label: "Event Report Expert Lecture on Smart Grid", url: "/pdf/electrical/events/expert-lecture-smart-grid.pdf" },
          { label: "Event Report- Rain Water Harvesting", url: "/pdf/electrical/events/rain-water-harvesting.pdf" },
        ],
      },
    ],
  },

  // The pasted text has the questions only. Answers are a plain-words summary (not word-for-word); replace with the exact text if needed.
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "Is a B.Tech in Electrical Engineering a good career option for the future?",
        answer: "Yes. Demand stays steady because of electric vehicles, solar projects and metro lines, and core-branch fundamentals remain useful over a whole career. Practical skills such as PLC programming or EV systems open even more doors.",
      },
      {
        question: "What jobs can I get after B.Tech in Electrical Engineering?",
        answer: "Freshers often start in power plants, factories, design, machine maintenance or automation (control panels and PLCs). Electricity boards, construction firms and EV and solar companies also hire, and experienced engineers can move into project management or technical sales.",
      },
      {
        question: "Can electrical engineers get government or PSU jobs through GATE?",
        answer: "Yes. Many public-sector power and energy companies recruit through GATE scores, while state electricity boards run their own exams and ESE is another route. A good GATE score also helps with M.Tech admission, so starting preparation in third year is a good idea.",
      },
      {
        question: "Which is better: Electrical Engineering or Computer Science Engineering?",
        answer: "It depends on your interests. CSE suits those who enjoy coding and apps; Electrical suits those curious about how power systems and equipment work. Electrical graduates can still apply for core industry and government jobs, and coding skills can be added later for automation or embedded work.",
      },
      {
        question: "What is the difference between Electrical Engineering and Electronics & Communication Engineering?",
        answer: "Electrical Engineering deals with high-power systems such as generation, motors and transformers. Electronics & Communication deals with smaller-scale electronics such as chips, circuit boards and communication signals.",
      },
      {
        question: "Does Electrical Engineering involve coding or software skills?",
        answer: "Some. Students use software for circuit design and power-system simulation and may program controllers such as PLCs. Basic programming helps in automation, embedded systems and EV technology, though it is not at the level of a CSE course.",
      },
      {
        question: "Can I work in electric vehicles or renewable energy after Electrical Engineering?",
        answer: "Yes. Both fields need electrical graduates for motors, battery systems, charging infrastructure and solar or wind projects, on site and in design. Taking an internship in these areas early is recommended.",
      },
      {
        question: "What can I study after B.Tech in Electrical Engineering?",
        answer: "Options include an M.Tech in power systems, electric vehicles, control systems or renewable energy, an MS abroad, an MBA, certifications in automation or PLC/SCADA, and a PhD for research or teaching.",
      },
    ],
  },
};
