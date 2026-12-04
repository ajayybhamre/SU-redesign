// "Explore SOET" page content. Sources: sandipuniversity.edu.in/engineering-technology/commonpage.php
// and school-of-engineering-technology.php, plus the text supplied for USPs, VAP and FAQ.
// Sections left out here (team, gallery, calendar, magazine) keep the "will be added soon" note.

const MAIN_SITE_EVENTS = "https://www.sandipuniversity.edu.in/engineering-technology/commonpage.php";

const vapTable = (heading, columns, rows) => ({ heading, compact: true, columns, rows });
const VAP_COLUMNS = ["Sr. No.", "Program", "Commencement of the program", "Duration in Hrs", "Beneficiary", "Mode of Conduction", "Brochure"];
const view = { label: "View", url: "#" };

export default {
  usps: {
    heading: "School of Engineering & Technology – (USPs)",
    items: [
      "Interdisciplinary Engineering Programs",
      "Industry-Oriented Curriculum",
      "Highly Qualified Faculty from NIT/IIT",
      "Strong Industry Linkages and Internship Opportunities",
      "Placement and Career Development Support",
      "Cutting-Edge Infrastructure",
      "Research and Innovation Ecosystem",
      "Skill Development & Global Exposure",
      "Practical-based education is followed here to make the students Industry ready",
      "Hands-on training for each and every Module",
      "Outcome Based Education(OBE) Implementation",
      "Experiential Learning",
      "Providing Minor Courses",
      "Enhancement of Soft Skill through training sessions",
      "Expert lecture sessions for students from Industry, Academic & field persons.",
      "Faculty Advisor system for mentoring of students",
      "Strong Research Culture",
      "Student Innovation & Start-up Ecosystem",
      "International Academic Exposure",
      "Industry Expert Mentorship",
      "interdisciplinary Learning Opportunities",
      "Advanced Laboratories",
      "Entrepreneurship Development Support",
      "Strong Alumni Network",
      "Holistic Student Development",
    ],
    listColumns: 2,
  },

  visionMission: {
    heading: "Vision & Mission",
    groups: [
      {
        heading: "School of Engineering & Technology",
        body: "Vision: To be one of the most preferred learning place to nurture future global leaders congenial to society.",
        items: [
          "UM1: Offering well balanced programmes with scholarly faculty and state-of-art facilities to impart high level of knowledge.",
          "UM2: Providing student - centered education and foster their growth in critical thinking, creativity, Entrepreneurship, problem solving and collaborative work.",
          "UM3: Involving progressive and meaningful research with concern for sustainable development.",
          "UM4: Enabling the students to acquire the skills for global competencies.",
          "UM5: Inculcating Universal values, Self-respect, Gender equality, Dignity and Ethics.",
        ],
      },
      {
        heading: "Department of Mechanical Engineering",
        body: "Vision: Build Professionals in the field of Mechanical Engineering to serve the society and industry.",
        items: [
          "M1: To impart quality technical education in Mechanical, Production and Industrial Engineering.",
          "M2: To inculcate Sustainable Managerial Skills, Research and Learning Attitudes, and Social Responsibilities.",
          "M3: To be committed to fulfil the needs of society in manufacturing and service sector.",
        ],
      },
      {
        heading: "Department of Aero Engineering",
        body: "Vision: Our vision is to transform Sandip University Aerospace Engineering (SUAE) reaching pinnacle in Aerospace Engineering through the dedicated efforts of highly qualified faculty, able administration, course appropriate laboratory facilities and grooming the students to become world class engineers and ethical societal members.",
        items: [
          "Mission: To provide capable, motivated, and well prepared students with an Aerospace Engineering education of the highest quality, that will enable them to reach their maximum potential in a technological world; to significantly advance knowledge, its applications and integration in aerospace related disciplines.",
        ],
      },
      {
        heading: "Department of Electrical Engineering",
        body: "Vision: To impart knowledge in electrical engineering to develop professionals and leaders to meet the global challenges and to be socially responsible.",
        items: [
          "DM1: To establish a vibrant learning environment to enable students for lifelong learning with ethical practices to face challenges of electrical engineering education by providing state-of-art infrastructural and laboratory facilities.",
          "DM2: To promote active learning, critical thinking and engineering judgment coupled with business, entrepreneurial skills with leadership quality.",
          "DM3: To establish a center of excellence in the field of power system, power quality and energy management through solving complex industrial engineering problems.",
          "DM4: To encourage students for innovation, research and real world problems with a multidisciplinary approach.",
          "DM5: To offer testing, consultancy and R&D services to various social, educational, industrial and commercial organizations for self-reliance.",
        ],
      },
      {
        heading: "Department of Civil Engineering",
        body: "Vision: To develop competent Civil Engineers of global standards in promoting sustainable infrastructure growth.",
        items: [
          "DM1: To impart world class Civil Engineering knowledge with proper blend of theoretical, industrial and research inputs coupled with activity based learning.",
          "DM2: To provide an intellectually challenging learning ambience, that encourages and enables our students, faculty and staff to achieve their best in a diverse community.",
          "DM3: To serve as a reliable, highly capable resource for society, the profession and the university through activities in professional organizations, campus committees, consultancy, sponsored research, government agencies and continuing education.",
        ],
      },
    ],
  },

  vap: {
    heading: "VAP / Certification",
    tables: [
      vapTable("VAP / Certification Course List for Electrical Engineering Department", VAP_COLUMNS, [
        ["1", "VAP - Object Oriented Programming (Python)", "1/12/2025", "30", "B. Tech Electrical Engineering (II Year)", "Offline", view],
        ["2", "MATLAB for Electrical and Electronics Engineers", "1/12/2025", "30", "B. Tech Electrical Engineering (III Year)", "Offline", view],
        ["3", "VAP - Installation & Repairing of Electrical Components", "1/12/2025", "30", "Introduction to PLC/SCADA", "Offline", view],
      ]),
      vapTable("VAP / Certification Course List for Aerospace / Aeronautical Engineering Department", VAP_COLUMNS, [
        ["1", "Python Programming", "1/12/2026", "30", "B.Tech Fourth Year", "Offline", view],
        ["2", "ANSYS Fluid Dynamics", "1/12/2026", "30", "B.Tech Third Year", "Offline", view],
        ["3", "Auto CAD", "1/12/2026", "30", "B.Tech Second Year", "Offline", view],
      ]),
      vapTable("VAP / Certification Course List for Mechanical Engineering Department", VAP_COLUMNS, [
        ["1", "VAP : Geometric Dimensioning & Tolerance (GD&T)", "12/1/2026", "30", "B.Tech Mechanical Engineering – Second Year", "Offline", view],
        ["2", "VAP: E-Vehicle Technology", "15/12/2025", "32", "B.Tech Mechanical Engineering – Third Year", "Offline", view],
      ]),
      vapTable("VAP / Certification Course List for Civil Engineering Department", VAP_COLUMNS, [
        ["1", "Revit Architecture (BIM)", "12/01/2026", "60", "Beneficiary B.Tech Civil Engineering – Second Year", "Offline", view],
        ["2", "Google Sketchup", "15/12/2025", "30", "B.Tech Civil Engineering – Third Year", "Offline", view],
      ]),
      vapTable("VAP / Certification Course List for Biotechnology Engineering Department", VAP_COLUMNS, [
        ["1", "VAP - Computational Tools and Structural Biology for Modern Biotechnology", "1/12/2026", "30", "B. Tech Biotechnology Second Year (IV) Semester", "Offline / Online Mode (For Expert Talk Only)", view],
        ["2", "VAP - Biostatistics and Epidemiological Data Analysis", "10-Jul-2026", "30", "B. Tech Biotechnology Second Year (III Semester)", "1. Offline\n2. Online Mode (For Expert Talk Only)", view],
        ["3", "VAP - Molecular Docking and Simulation", "09-Jul-2026", "30", "B. Tech Biotechnology Third Year (V Semester)", "1. Offline\n2. Online Mode (For Expert Talk Only)", view],
      ]),
    ],
  },

  awards: {
    heading: "Awards",
    table: {
      columns: ["Sr. No.", "Awards"],
      rows: [
        ["1", "Aerospace Engineering Students Achieved first prize on National Science Day a grand Science Exhibition on 28th February 2020 and on 1st March 2020 conducted by Giant Metrewave Radio Telescope (GMRT)-TIFR, Narayangaon, India, out of 300 participants, and 20,000 visitors were attracted by the project exhibited."],
        ["2", "Mr.Kaustubh Phadke, Dr. Swati Patil & Dr. Mahesh Endait Received \"Best Paper Award\" for a paper entitled Effective utilization of RDF from the municipal corporations in India for use at the Cement Kiln at ScTACE 2022 [3 rd INTERNATIONAL VIRTUAL CONFERENCE, 2022] held in SHRI VISHNU ENGINEERING COLLEGE FOR WOMEN(Autonomous), Vishnupur, BHIMAVARAM, on 17th December 2022."],
        ["3", "Sandip University, Faculty from Electrical and Electronics Engineering Department Dr. Prakash G. Burade was awarded as Best Reviewer under Elsevier."],
        ["4", "Dr. Prakash G. Burade Received \"Excellence in Research Award-2017\" for contributing in education at ICSESD, Bangkok in association with the University of London and Institution of Engineers, Amravati Local Centre, India, on 28/05/2017."],
        ["5", "Dr. Prakash G. Burade Received \"Rajiv Gandhi Gold Award\" for best in education. On 2012, New Delhi"],
        ["6", "Dr. Mahendra D. Shinde received a \"National level Best Teacher award/Academician Award-2022\" by Global Foundation, Bacheri, Tal-Malshiras, District-Solapur, Maharashtra, India Pin-413310"],
        ["7", "Dr. Anand S. Relkar, received best Research Paper award in the National level conference organised by NITIE, during Dec. 2018."],
        ["8", "Dr. V. N. Sulakhe Received \"Academic Excellence Award-2017\" for contributing in education at ICSESD, Bangkok in association with the University of London and Institution of Engineers, Amravati Local Centre, India, on 28/05/2017"],
        ["9", "Dr. V. N. Sulakhe received \"Best Paper Award\" for a paper entitled \"Parametric Optimization of EDM Process through WC-Cu Composite Electrode\", at IEEE ICONSTEM 2016 at Jeppiaar Engineering College, Chennai, Tamilnadu, India, on 30/03/2016 - 31/03/2016."],
        ["10", "Dr. V. N. Sulakhe received \"Best Paper Award\" for a paper entitled \"Some Investigations into EDM of D2 Tool Steel Using Different Composite Electrode Materials\", at ICRTRES-2016 VB Kolte College of Engineering, Malkapur India, 28/02/2016- 29/02/2016."],
        ["11", "Dr. V. N. Sulakhe received \"Best Paper Award\" for a paper entitled \"Statistical Analysis on MRR and Ra in EDM of HcHcr D2 Tool Steel Using AlSiC Composite Electrode\", NCETET-2016, BVCOE, Kolhapur, India, 01/03/2016."],
        ["12", "Prof Dr A S Maheshwari Received \"I2OR National Eminent Academic Leader Award 2020\" instituted by the International Institute of organized Research (I2OR) which is a registered MSME with the Ministry of Micro, Small and Medium Enterprises, Government of India and is advocating Academic and Research Programs for API and Career Advancement Scheme on 09/12/2020"],
        ["13", "Prof Dr A S Maheshwari Received fellow membership of the of International Institute of Organized Research (I2OR) w.e.f. May 2021"],
        ["14", "Prof Dr A S Maheshwari Received \"Guru Ratna Award\" for his contribution in field of education on 05/09/2020"],
      ],
    },
  },

  achievements: {
    heading: "Achievements",
    tables: [
      {
        heading: "Students Achievements",
        wide: true,
        columns: ["Sr. No.", "Name of the Student", "Title of the Event", "Prizes Received if any", "Dates"],
        rows: [
          ["1.", "Sharda More, Rushikesh Jaware", "National Centre for Radio Astrophysics set up by Tata Institute of Fundamental Research conducted a two-day Science Exhibition on account of Science Day", "1st Prize", "28/02/2020"],
          ["2.", "Viraj Desai, Jitesh Swami, Dishant Sonawane", "Poster Competition", "1st prize", "23/04/2022"],
        ],
      },
    ],
  },

  // Counts and examples as listed on the main site; the full PDF reports are on that page.
  events: {
    heading: "Departmental Events",
    body: "Event reports of the School of Engineering & Technology, grouped by department. The full list of reports (PDF) is available on the main site.",
    cards: [
      { title: "Aerospace", description: "About 40 reports, including the MOU signing with Indemar Aerospace, National Engineers' Day and an ISRO report." },
      { title: "Electrical", description: "About 15 reports, including industrial visits to Suzlon and a thermal power plant." },
      { title: "Basic Science & Humanities", description: "About 30 reports, including the eminent lecture series and an industrial visit to Sahyadri Farms." },
      { title: "Civil", description: "About 90 reports, including ICACE–2026, field visits and workshops." },
      { title: "Mechanical", description: "About 70 reports, including tech fest tournaments and industrial visits." },
      { title: "Biotechnology", description: "About 10 reports, including a visit to Sula Vineyards and INSIGHT 2K26." },
      { title: "Electronics & Telecommunication", description: "5 reports, including a Hackathon and a tree plantation drive." },
      { title: "SOET-wide", description: "Events such as Infinity 2k21 and the Eminent Lecture Series." },
    ],
    links: [{ label: "All event reports on the main site", url: MAIN_SITE_EVENTS, type: "WEB" }],
  },

  organogram: {
    heading: "Organogram",
    links: [{ label: "School of Engineering & Technology Organogram", url: "https://www.sandipuniversity.edu.in/engineering-technology/pdf/Organogram.pdf" }],
  },

  // Answers are a plain-words summary of the main site's FAQ, not word for word.
faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        question: "Which B.Tech and M.Tech programs does the School of Engineering & Technology offer?",
        answer:
          "Sandip University’s School of Engineering & Technology in Nashik offers seven B.Tech branches, including Civil, Mechanical, Electrical, Aerospace, and Aeronautical Engineering.\n\nThere are also nine M.Tech programs, covering areas such as structural, construction, environmental, transportation, design, power systems, and electric vehicles. The school also runs B.Plan and M.Plan.",
      },
      {
        question: "What is the duration of B.Tech and M.Tech, and is a PhD option available?",
        answer:
          "B.Tech is 4-Years and M.Tech is 2 years programe. That’s the duration at Sandip University, Nashik.\n\nDiploma holders can skip the first year and join the B.Tech directly in the second year. If you're interested in research after your master’s, PhD programs are available in Civil, Electrical, and Mechanical Engineering.",
      },
      {
        question: "What is the eligibility for B.Tech and M.Tech admission?",
        answer:
          "For B.Tech, you need to complete 12th with Physics and Chemistry. Your third optional subject can be Mathematics or Biology, so PCM, PCB, and PCMB students can all apply.\n\nThe minimum is 50% marks, or 45% if you’re from a reserved category. M.Tech is open to B.E. or B.Tech graduates from a related branch who have scored 50% or above. Reserved category students need 45%.",
      },
      {
        question: "Which entrance exams are accepted, and can I get B.Tech admission without JEE?",
        answer:
          "Yes, JEE isn’t compulsory. Sandip University accepts JEE Main and MHT-CET scores for B.Tech. For M.Tech, a valid GATE score is accepted.",
      },
      {
        question: "Does Sandip University offer lateral entry (direct second year) for diploma holders?",
        answer:
          "Yes. Diploma holders can join B. Tech directly in the second year and complete the degree in three years. You’ll need a diploma in any branch of engineering or technology with at least 45% marks, or 40% if you’re from a reserved category. Lateral entry is also open to B.Sc graduates with the same percentage who studied Mathematics in Class 12, and to D.Voc students from a related field. D.Voc students get bridge courses in subjects like Mathematics and Physics to help them catch up.",
      },
      {
        question: "Are scholarships available for engineering students?",
        answer:
          "Yes, and there are three kinds. Merit scholarships are based on your Class 12, MHT-CET, or JEE score. Students scoring 90% or more get their full tuition fee waived, while scores between 75% and 89.99% earn a 50% to 75% waiver. If you’ve won medals in sports at the state, national, or international level, you can get between 15% and 100% off tuition. There are also concessions for children of armed forces and police personnel, and for children and grandchildren of freedom fighters.",
      },
      {
        question: "When does admission open, and how do I apply?",
        answer:
          "Admissions for each academic year are announced on the Sandip University website, usually early in the calendar year. The whole process is online/offline. Head to admission.sandipuniversity.edu.in, register, and pick the course you want. You’ll be asked for your mark sheets and a recent colour passport-size photo, so keep scanned copies ready. Pay the fee online, and that’s it; your application is submitted.",
      },
      {
        question: "What are the placement opportunities, and which companies recruit engineering graduates?",
        answer:
          "There is a dedicated placement cell at Sandip University that helps engineering students land internships and prepares them for campus drives. Companies that have partnered with the School of Engineering & Technology for placements include ABB, Mahindra, Godrej, Infosys, Amazon, Atos, Dhoot Transmissions, Datamatics, and GeBBS Consulting. The school’s internship program gives students industry experience before they graduate, which helps when campus drives begin. You can see year-wise details on the university’s placements page.",
      },
      {
        question: "Which engineering branch should I choose after 12th?",
        answer:
          "Your branch should match what you enjoy. Civil suits students drawn to roads and buildings, and Mechanical suits those who like machines. Into circuits or power? Look at Electrical or E&TC. Aerospace and Aeronautical are for students who love flight. Coming from PCB? Biotechnology fits.",
      },
      {
        question: "Where is the campus, and is hostel accommodation available?",
        answer:
          "Sandip University’s campus is on Trimbak Road in Nashik, Maharashtra. Engineering students who are moving from other cities can stay in the on-campus hostel. For hostel fees and room options, contact the admission helpline at 1800-212-2714.",
      },
    ],
  },
};
