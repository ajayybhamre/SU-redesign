// Course-specific content for: /engineering-technology/btech-aeronautical-engineering
// Sections show in the order they are written here, and become the sidebar list.
// Text is as published on the main site. Document links use the PDFs in /public/pdf/aeronautical.
// Lab photos and Board of Studies photos are shared with the Aerospace page.
import cadLab from "../../../../assets/images/aerospace/labs/cad-lab.png";
import flightControlsLab from "../../../../assets/images/aerospace/labs/flight-controls-lab.png";
import avionicsLab1 from "../../../../assets/images/aerospace/labs/avionics-lab-1.png";
import avionicsLab2 from "../../../../assets/images/aerospace/labs/avionics-lab-2.png";
import lab1 from "../../../../assets/images/aerospace/labs/lab-1.jpg";
import lab2 from "../../../../assets/images/aerospace/labs/lab-2.jpg";
import lab3 from "../../../../assets/images/aerospace/labs/lab-3.jpg";
import lab4 from "../../../../assets/images/aerospace/labs/lab-4.jpg";
import lab5 from "../../../../assets/images/aerospace/labs/lab-5.jpg";
import lab6 from "../../../../assets/images/aerospace/labs/lab-6.jpg";
import lab7 from "../../../../assets/images/aerospace/labs/lab-7.jpg";
import lab8 from "../../../../assets/images/aerospace/labs/lab-8.jpg";
import lab9 from "../../../../assets/images/aerospace/labs/lab-9.jpg";
import lab10 from "../../../../assets/images/aerospace/labs/lab-10.jpg";
import lab11 from "../../../../assets/images/aerospace/labs/lab-11.jpg";
import lab12 from "../../../../assets/images/aerospace/labs/lab-12.jpg";
import rajkumarPant from "../../../../assets/images/aerospace/bos/rajkumar-pant.png";
import ganapatiJoshi from "../../../../assets/images/aerospace/bos/ganapati-joshi.png";
import raviKumarVarma from "../../../../assets/images/aerospace/bos/ravi-kumar-varma.png";
import kamleshKulkarni from "../../../../assets/images/aerospace/bos/kamlesh-kulkarni.png";

const FEE_TABLE_LINKS = [
  { text: "as per table 8.4", url: "/pdf/soet-fees/table-8-4.pdf" },
  { text: "Refer table 1.10 of Appendix-1", url: "/pdf/soet-fees/table-1-10.pdf" },
];
export default {
  overview: {
    heading: "About Aeronautical Engineering",
    body: [
      "Sandip University one of the best B.Tech Aeronautical Engineering programs in Maharashtra. The course is structured to provide students with a detailed understanding of the principles of aeronautical engineering, grasp technical mechanics related to the field, and build a dynamic skill set that can set them apart from their competitors in the job market. This program at Sandip University spans four years and eight semesters, complete with compulsory internships, projects, assignments, group projects, and much more.",
      "Sandip University seeks to develop each student’s innate talent, independent thinking skills, problem-solving skills, and soft skills to help them become successful leaders of tomorrow. The University’s aeronautical engineering program is designed after consultation with leading industry experts. The course curriculum is upgraded every year to ensure that the latest and upcoming trends of the industry are represented in the curriculum.",
      "As one of the best aeronautical engineering colleges in Nashik, students at Sandip University are trained in a high-tech aeronautical engineering lab fully equipped with all the latest tech in the industry. Students are coached for a bright career through employment enhancement programs and entrepreneurship development programs. The constant industry connection helps students foster a deep-seated understanding of industry expectations, preparing them for a global career upon graduation.",
    ],
    itemsHeading: "Key Features of the Program at Sandip University",
    items: [
      "Industry-synced curriculum",
      "Value addition and global certification programs",
      "Research-based and project-based pedagogy",
      "Dedicated labs equipped with futuristic tech",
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
          { label: "Syllabus (2026 Pattern)", url: "/pdf/aeronautical/sem-3-syllabus.pdf" },
          "–",
          { label: "Syllabus (2024 Pattern)", url: "/pdf/aeronautical/sem-5-syllabus.pdf" },
          "–",
          { label: "Syllabus (2023 Pattern)", url: "/pdf/aeronautical/sem-7-syllabus.pdf" },
          "–",
        ],
      ],
    },
  },

  outcomes: {
    heading: "PEO,PO,PSO,CO",
    groups: [
      {
        heading: "Program Educational Objective (PEO's)",
        items: [
          "PEO1: To produce graduates having a strong background of basic science, Mathematics & Engineering and ability to use these tools",
          "PEO2: To produce graduates who can demonstrate technical competence in the field of Aerospace and Aeronautical engineering and develop solutions to the complex problems",
          "PEO3: To produce graduates having professional competence through life-long learning such as advanced degrees, professional skills and other professional activities related globally to engineering & society",
          "PEO4: To produce graduates who function effectively in a multi-disciplinary environment and individually, within a societal and environmental context.",
          "PEO5: To produce graduates who would be able to take individual responsibility and work as a part of a team towards the fulfillment of both individual and organizational goals.",
        ],
      },
      {
        heading: "Programme Outcome (PO's)",
        items: [
          "PO1: Engineering knowledge: Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.",
          "PO2: Problem analysis: Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences.",
          "PO3: Design/development of solutions: Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations",
          "PO4: Conduct investigations of complex problems: Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions",
          "PO5: Modern tool usage: Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of the limitations",
          "PO6: The engineer and society: Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.",
          "PO7: Environment and sustainability: Understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.",
          "PO8: Ethics: Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice",
          "PO9: Individual and team work: Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.",
          "PO10: Communication: Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions",
          "PO11: Project management and finance: Demonstrate knowledge and understanding of the engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.",
          "PO12: Life-long learning: Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.",
        ],
      },
      {
        heading: "Programme Specific Outcome (PSO's)",
        items: [
          "PSO1: Should be able to understand the concepts of Aerospace and Aeronautical Engineering and their applications in the field of Propulsion technology, Aerodynamics, Aerospace system design, communication, navigation and control of airplane, space technology and other relevant areas.",
          "PSO2: Should have an ability to apply technical knowledge and usage of modern technology and advances related to Aerospace and Aeronautical engineering for solving real world Problems",
          "PSO3: Should have the capability to analyze, comprehend, design & develop Aerospace subsystems/ systems for a variety of engineering applications and thus demonstrating professional ethics & concern for societal well-being.",
        ],
      },
    ],
  },

  fees: {
    heading: "Fee Structure & Eligibility",
    programmes: [
      {
        group: "School of Engineering & Technology (UG)",
        title: "B.Tech (Aeronautical Engineering)",
        facts: [
          { label: "Semesters", value: "8" },
          { label: "Years", value: "4" },
          { label: "Mode", value: "Sem" },
        ],
        fees: [
          { label: "Academic Fees Per Year (INR)", value: "Rs. 1,30,000/-" },
          { label: "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)", value: "Rs. 10,000 /-" },
        ],
        total: { label: "Fees Per Year", value: "Rs.1,40,000/-" },
        linkWords: FEE_TABLE_LINKS,
        eligibility: [
          "Passed 10+2 examination with Physics/ Mathematics / Chemistry/ Computer Science/ Electronics/ Information Technology/ Biology/ Informatics Practices/ Biotechnology/ Technical Vocational subject/ Agriculture/ Engineering Graphics/ Business Studies/ Entrepreneurship as per table 8.4 Agriculture stream (for Agriculture Engineering) Obtained at least 45% marks (40% marks in case of candidates belonging to reserved category) in the above subjects taken together",
          "OR",
          "Passed min. 3 years Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) subject to vacancies in the First Year, in case the vacancies at lateral entry are exhausted. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing, etc., for the students coming from diverse backgrounds to prepare Level playing field and desired learning outcomes of the programme).",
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
      { alt: "CAD Lab", image: cadLab },
      { alt: "Flight Controls Lab", image: flightControlsLab },
      { alt: "Avionics Lab", image: avionicsLab1 },
      { alt: "Avionics Lab", image: avionicsLab2 },
      { alt: "Aerospace Department", image: lab1 },
      { alt: "Aerospace Department", image: lab2 },
      { alt: "Aerospace Department", image: lab3 },
      { alt: "Aerospace Department", image: lab4 },
      { alt: "Aerospace Department", image: lab5 },
      { alt: "Aerospace Department", image: lab6 },
      { alt: "Aerospace Department", image: lab7 },
      { alt: "Aerospace Department", image: lab8 },
      { alt: "Aerospace Department", image: lab9 },
      { alt: "Aerospace Department", image: lab10 },
      { alt: "Aerospace Department", image: lab11 },
      { alt: "Aerospace Department", image: lab12 },
    ],
  },

  achievement: {
    heading: "Achievements",
    groups: [
      {
        heading: "Faculty Achievements:",
        items: [
          "Ravi Krishna Swami Garigipati, “A Phase change dynamics based system for additive manufacturing development of alloys”, Application Number: 202341009177 A, Indian Patent, date of filing: 12/02/2023, Date of Publication: 17/02/2023.",
          "Mr. Sujeet Kumar Pandey “An IOT Based Smart Drip Irrigation and Pest Control Management System”. Application Number: 202321005077. CBR Number: on 25-Jan 2023.",
          "Shiva Prasad U.”A System for Information Management in Computerized Injectors” Application No. 202211010459 A, Patent Filed Date: 27/02/2022, June 2022.",
          "Sandeep Juluru “Design of Electromagnetic Rail Gun for Aerospace Applications” Application No. 202241070716, December 2022.",
          "Sandeep Juluru, Awarded उत्कृष्ट शिक्षक पुरस्कार 2022, instituted by the International Institute of organised Research (I2OR) which is a registered MSME with the Ministry of Micro, Small and Medium Enterprises, Government of India.",
        ],
      },
    ],
    tables: [
      {
        heading: "Students Achievements :",
        wide: true,
        columns: ["Sr. No.", "Name of the Student", "Title of the Event", "Prizes Received if any", "Dates"],
        rows: [
          ["1.", "Yuvraj Ramdas Pagare", "National level Innovation Fest organised by Government College of Engineering", "1st prize", "05/02/2023"],
          ["", "", "National level Project Competition and Exhibition organised by JIT College, Nashik", "1st prize", "21/02/2023"],
          ["", "", "Project Exhibition in National Level TechFest organised by SOCSE, Sandip University, Nashik", "1st prize", "14/06/2023"],
          ["", "", "State level Online Project Competition by Pimpri Chinchwad Polytechnic on project", "1st prize", "18/06/2021"],
          ["", "", "National Conference on Emerging Trends in Engineering and Technology organised by MVP RSM Polytechnic in association with Indian Society of Technical Education, ISHRAE and CSI Nashik", "2nd prize", "09/06/2021"],
          ["", "", "Project Presentation in 10th National Level Technical & Non-Technical Events of Techxellence 2022", "2nd prize", "15/05/2022"],
          ["", "", "Project Competition at National Level Techfest by EESA, Sandip Foundation", "2nd prize", "15/04/2022"],
          ["2.", "Sharda More, Rushikesh Jaware", "National Centre for Radio Astrophysics set up by Tata Institute of Fundamental Research conducted a two-day Science Exhibition on account of Science Day", "1st Prize", "28/02/2020"],
          ["3.", "Viraj Desai, Jitesh Swami, Dishant Sonawane", "Poster Competition", "1st prize", "23/04/2022"],
          ["4.", "Kunal Thuse, Siddhesh Phalke", "Aeromodelling", "1st prize", "13/05/2022"],
          ["5.", "Raunak Soni, Harish Pawar", "Best from Waste", "1st prize", "13/05/2022"],
          ["6.", "Harnish Khatri, Pooja Mohanty", "Technical Quiz", "1st prize", "13/05/2022"],
          ["7.", "Shubham Kamble, Jayesh Wagh, Bhushan Maghade, Jaidev Reddy, Jagdish Katta, Vedant Nehte", "Volleyball", "1st prize", "13/05/2022"],
          ["8.", "Mr. Yuvraj Pagare, Mr. Jaidev Reddy,Mr. Manav Patel,Mr. Bhuwnesh Kumar Mali,Mr. Dhruv Padhi", "IFERP-Student Project Competition 2023 \" at SRMIST Ramapuram, Chennai", "3rd prize", "17/04/2023"],
        ],
      },
      {
        heading: "Collaboration/MOU:",
        columns: ["Sr.No.", "Name of Dept.", "Name of Organisation", "Date of MOU", "Purpose"],
        rows: [
          ["1", "Department of Aero Engineering", "Aelosus Aerotech Pvt Ltd", "21/07/2018", "Internship training"],
          ["2", "Department of Aero Engineering", "Marthsakha Aerospace and Aviation Pvt Ltd", "10/08/2018", "Internship training"],
          ["3", "Department of Aero Engineering", "PBCS Aero hub", "10/07/2017", "Internship training"],
          ["4", "Department of Aero Engineering", "Skill Academy by Testbook", "17/09/2022", "Placement Training"],
        ],
      },
    ],
  },

  career: {
    heading: "Career Opportunities in Aeronautical Engineering",
    cards: [
      {
        title: "Aeronautical Engineer",
        description: "Aeronautical engineers are generally responsible for designing, developing, testing, and manufacturing aircrafts, spacecrafts, and relevant flight equipment. These professionals also maintain safety compliance, and design feasible projects.",
      },
      {
        title: "Aircraft Maintenance Engineer",
        description: "An aircraft maintenance engineer is tasked with ensuring the safety and flight-readiness of an aircraft or spacecraft before flight. They have to examine, repair, test, and maintain different components of the aircraft or spacecraft before they are okay to fly.",
      },
      {
        title: "Avionics Engineer",
        description: "Avionics engineers specialise in designing, developing, testing, and maintaining the electronic and electrical equipment and systems within an aircraft or spacecraft. These professionals can have a background in electrical engineering.",
      },
      {
        title: "Propulsion Engineer",
        description: "A propulsion engineer specialises in conceptualising and developing engines and systems technology for defence equipment, spacecrafts, surveillance equipment, and aircrafts. These professionals work in close proximity to aeronautical engineers.",
      },
    ],
  },

  research: {
    heading: "Research",
    links: [{ label: "Aerospace Research", url: "/pdf/aeronautical/aro-publication.pdf" }],
  },

  board: {
    heading: "Board of Studies",
    table: {
      columns: ["Sr. No.", "Name of Member", "Designation & Affiliation", "Area of Specialization", "Photo"],
      rows: [
        ["1", "Dr. Rajkumar S. Pant", "Senior Professor, IIT Bombay, Mumbai", "Aircraft Design, LTA Systems, Air Transportation, Optimization", { image: rajkumarPant, alt: "Dr. Rajkumar S. Pant" }],
        ["2", "Dr. Ganapati N. Joshi", "Professor & Head of the Department, Defence Institute of Advanced Technology, Pune", "Aerodynamics", { image: ganapatiJoshi, alt: "Dr. Ganapati N. Joshi" }],
        ["3", "Ravi Kumar Varma", "Scientist/Engineer-SF, Space Applications Centre (SAC), Indian Space Research Organisation (ISRO), Ahmedabad", "Propulsion", { image: raviKumarVarma, alt: "Ravi Kumar Varma" }],
        ["4", "Dr. Kamlesh Vasudeo Kulkarni", "Professor & Head, MIT-ADT University, Pune", "Composite Materials", { image: kamleshKulkarni, alt: "Dr. Kamlesh Vasudeo Kulkarni" }],
      ],
    },
  },

  // Answers are a plain-words summary of the main site's FAQ (not word-for-word); replace with the exact text if needed.
};
