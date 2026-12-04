// Course-specific content for: /engineering-technology/btech-electronics-telecommunications-engineering
// Sections show in the order they are written here, and become the sidebar list.
// Text is as published on the main site. Document links use the PDFs in /public/pdf/entc.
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
// Lab photos are the same ones used on the Electrical page (same on the main site).
import bosBartakke from "../../../../assets/images/entc/bos/pp-bartakke.png";
import bosMahajan from "../../../../assets/images/entc/bos/sp-mahajan.png";
import bosNanoty from "../../../../assets/images/entc/bos/archana-nanoty.png";
import bosRathore from "../../../../assets/images/entc/bos/jitendrakumar-rathore.png";

const FEE_TABLE_LINKS = [
  { text: "as per table 8.4", url: "/pdf/soet-fees/table-8-4.pdf" },
  { text: "Refer table 1.10 of Appendix-1", url: "/pdf/soet-fees/table-1-10.pdf" },
];

export default {
  overview: {
    heading: "About Electronics & Telecommunications Engineering",
    body: [
      "As a top electronics and telecommunication college in Maharashtra, Sandip University has developed a program for students who want to build a futuristic career. The B.Tech in Electronics and Telecommunication program is designed in tandem with industry experts who make recommendations that contribute towards an industry-relevant curriculum. Students achieve a highly globalised academic experience through a strategic training program.",
      "Sandip University’s 300+ acre Wi-Fi enabled campus is designed to provide students with a world class infrastructure for an elevated college experience. High-tech classrooms, well-equipped labs, fully-stocked libraries, lush green gardens, eco-friendly canteens, and comfortable hostels facilitate a positive environment for higher studies. The University’s faculty hold qualifications from top IITs and NITs, and bring with them a wealth of experience that helps students gain the right mentorship and training opportunities.",
      "Furthermore, students are engaged in employment enhancement programs and entrepreneurial development programs where students can either transition into sought-after professionals, or build on entrepreneurial dreams from scratch. At Sandip University, students are encouraged to become free-thinkers and independent leaders who can take the world towards a brighter and more sustainable future.",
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

  courseStructure: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "Approved Structure (Semester III – VIII)", url: "/pdf/entc/approved-structure-sem-3-8.pdf" }],
  },

  outcomes: {
    heading: "PEO,PO,PSO",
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
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        group: "School of Engineering & Technology (UG)",
        title: "B.Tech. (Electronics & Telecommunication)",
        facts: [
          { label: "Semesters", value: "8" },
          { label: "Years", value: "4" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 1,00,000 /-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 1,10,000/-" },
        linkWords: FEE_TABLE_LINKS,
        eligibility: [
          "Passed 10+2 examination with Physics/ Mathematics / Chemistry/ Computer Science/ Electronics/ Information Technology/ Biology/ Informatics Practices/ Biotechnology/ Technical Vocational subject/ Agriculture/ Engineering Graphics/ Business Studies/ Entrepreneurship as per table 8.4 Agriculture stream (for Agriculture Engineering) Obtained at least 45% marks (40% marks in case of candidates belonging to reserved category) in the above subjects taken together",
          "OR",
          "Passed min. 3 years Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) subject to vacancies in the First Year, in case the vacancies at lateral entry are exhausted. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing, etc., for the students coming from diverse backgrounds to prepare Level playing field and desired learning outcomes of the programme).",
        ],
      },
      {
        group: "School of Engineering & Technology (UG-Lateral Entry)",
        title: "B.Tech. (Electronics & Telecommunication)",
        facts: [
          { label: "Semesters", value: "6" },
          { label: "Years", value: "3" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 1,00,000 /-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs. 1,10,000/-" },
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
    heading: "Career Opportunities in Electronics & Telecommunications Engineering",
    cards: [
      {
        title: "Telecom Engineer",
        description: "Telecom engineers are tasked with designing communication systems, optical cables, telephone networks, and service equipment. They also have to conduct cutting-edge research to build the latest tech in telecommunication.",
      },
      {
        title: "Electronic Design Engineer",
        description: "Electronic design engineers are responsible for studying consumer needs and designing electronic equipment based on consumer demand. They also have to ensure that the equipment is safe and durable for consumer use.",
      },
      {
        title: "Technical Director",
        description: "A technical director is employed by an organisation to oversee the organisation’s technical strategies regarding telecommunications. They play a prominent role in the growth and development of an organisation in the long run.",
      },
      {
        title: "Network Planning Engineer",
        description: "A network planning engineer is tasked with planning, designing, and maintaining the communications network within an organisation. They ensure that the network is running smoothly and efficiently for optimal company success.",
      },
    ],
  },

  board: {
    heading: "Board of Studies",
    table: {
      wide: true,
      columns: ["Sr. No.", "Name", "Designation / Organization", "Photo"],
      rows: [
        ["1", "Dr. P. P. Bartakke", "Associate Professor, Associate Dean, COEP Technological University, Pune", { image: bosBartakke, alt: "Dr. P. P. Bartakke" }],
        ["2", "Dr. S. P. Mahajan", "Associate Professor, Incharge Finance and Accounts Officer, COEP Technological University, Pune", { image: bosMahajan, alt: "Dr. S. P. Mahajan" }],
        ["3", "Dr. Archana Nanoty", "Registrar – NIT, Hamirpur, Himachal Pradesh", { image: bosNanoty, alt: "Dr. Archana Nanoty" }],
        ["4", "Dr. Jitendrakumar Rathore", "Additional Executive Engineer, Training and Safety Dept. Eklahare, Nashik", { image: bosRathore, alt: "Dr. Jitendrakumar Rathore" }],
      ],
    },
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
          { label: "Semester III", url: "/pdf/entc/sem-3-syllabus.pdf" },
          "–",
          { label: "Semester V", url: "/pdf/entc/sem-5-syllabus.pdf" },
          "–",
          { label: "Semester VII", url: "/pdf/entc/sem-7-syllabus.pdf" },
          "–",
        ],
      ],
    },
  },
};
