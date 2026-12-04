/* =========================================
   FEE STRUCTURE  A.Y 2026-27
   Source: https://www.sandipuniversity.edu.in/fees-structure.php
   Row format: [programme, sem, year, mode, eligibilityKey, academic, special, total]
   Rows with "-" fees are specialisation group headings.
========================================= */

export const academicYear = "2026-27";

export const pdfLinks = {
  t84: "https://www.sandipuniversity.edu.in/pdf/8.4.pdf",
  t84Planning: "https://www.sandipuniversity.edu.in/8.4_Planning.pdf",
  t110: "https://www.sandipuniversity.edu.in/pdf/1.10.pdf",
};

/* ---------- ELIGIBILITY TEXTS ---------- */

const ENG_SUBJECTS =
  "Passed 10+2 examination with Physics/ Mathematics / Chemistry/ Computer Science/ Electronics/ Information Technology/ Biology/ Informatics Practices/ Biotechnology/ Technical Vocational subject/ Agriculture/ Engineering Graphics/ Business Studies/ Entrepreneurship as per table 8.4. Agriculture stream (for Agriculture Engineering). Obtained at least 45% marks (40% marks in case of candidates belonging to reserved category) in the above subjects taken together OR Passed min. 3 years Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) subject to vacancies in the First Year, in case the vacancies at lateral entry are exhausted. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing, etc., for the students coming from diverse backgrounds to prepare Level playing field and desired learning outcomes of the programme).";

const LATERAL =
  "Passed Minimum Three years/Two years (Lateral Entry) Diploma examination with at least 45% marks (40% marks in case of candidates belonging to reserved category) in Any branch of Engineering and Technology. OR Passed B.Sc. Degree from a recognised University as defined by UGC, with at least 45% marks (40% marks in case of candidates belonging to reserved category) and passed 10+2 examination with Mathematics as a subject. OR Passed D.Voc. Stream in the same or allied sector. (The Universities will offer suitable bridge courses such as Mathematics, Physics, Engineering drawing etc, for the students coming from diverse backgrounds to achieve desired learning outcomes of the programme). Refer table 1.10 of Appendix-1.";

const PG_BACHELOR =
  "Passed Bachelor’s Degree or equivalent in the relevant field. OR Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination.";

export const eligibility = {
  engUG: ENG_SUBJECTS,
  engBiotech:
    "Must be passed in 12th PCM/PCB from a recognised Board: Passed 10+2 examination with Physics/ Mathematics / Chemistry/ Computer Science/ Electronics/ Information Technology/ Biology/ Informatics Practices/ Biotechnology/ Technical Vocational subject",
  bplan:
    "Candidates must have completed the 10+2 examination from a recognized board with Mathematics as a compulsory subject, along with other subjects as specified in Table 8.4 (Planning), and must have secured at least 45% marks in the qualifying examination (40% for candidates belonging to reserved categories). OR Candidates must have passed the D.Voc stream in the same or an allied sector.",
  engLateral: LATERAL,
  pgBachelor: PG_BACHELOR,
  envEng:
    "Passed Bachelor's Degree or equivalent in the Civil Engineering/ Chemical Engineering/ Environmental Engineering/ Mechanical Engineering/ Architecture/ Biotechnology Or an M.Sc. degree in Environmental science/ Environmental Chemistry /Environmental Biology discipline with a minimum of at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination.",
  valuation:
    "Passed in B.E / B.Tech Civil/ B.Arch with at least 50% marks (45% marks in case of candidates belonging to reserved category)",
  mplan:
    "Passed B.Arch, B.Tech, BE in Civil (Geography/Sociology/Economics), B.Planning or equivalent qualification with minimum 50% aggregate marks (45% marks in case of candidates belonging to reserved category) in the qualifying examination.",
  mtechEV:
    "Passed Bachelor’s Degree or equivalent in the relevant field in domains such as Automotive, Electrical, Electrical and Electronics, Mechanical, Electronics and Telecommunication, Electronics and Communication, Instrumentation, Electronics. Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination.",
  bscCS:
    "H.Sc.(10+2) level examination in Science with Mathematics from any recognised Board / Council with minimum 45% marks for general (open) category and 40% marks for students of reserved category.",
  bca:
    "Higher Secondary School Certificate (10+2) or its equivalent Examination with 45% marks (40% for reserved category candidate as per Maharashtra state government rules) and English as one of the Subjects. OR Three year Diploma Course (after S.S.C.) OR Two year Diploma Courses in Pharmacy (after H.S.C.) OR Higher Secondary School Certificate (10+2) Examination with 45% marks and any Vocational subject at (10+2) level.",
  mca:
    "Passed BCA/B.Sc (Computer Science) / B.Sc IT / B.E (CSE)/ B.Tech CSE / B.E (IT) / B.Tech IT or equivalent degree. Or Passed any graduation degree (e.g: B.E / B.Tech/ B.Sc / B.Com. / B.A./ B.Voc./ etc) preferably with Mathematics at 10+2 level or at graduation level, Obtaining at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying examination. (For students having no Mathematics background compulsory bridge course will be framed by the respective university / Institution and additional bridge courses related to computer subjects as per the norms of the concerned University.)",
  anyStream10plus2:
    "Passed 10+2 or equivalent course in any discipline from recognised Board/ Council/ University with minimum 45% marks for general (open) category and 40% marks for reserved category",
  aviation: "All intermediate with min 50% can enroll in this program",
  bcom:
    "Passed 10+2 or equivalent course in any discipline from any recognised Board / Council / University with minimum 45% marks for general (open) category and 40% marks for students of reserve class category.",
  mbaAptitude:
    "Minimum of 55% in UG Degree from any discipline Or Students should appear in CAT / XAT / MAT Or Any state CET Or Have to score \"Sandip University Management Aptitude Test (SU - MAT)\"",
  mbaGeneral:
    "Passed Bachelor Degree of minimum 3 years duration. Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination.",
  dpharm:
    "Passed 10+2 examination with Physics and Chemistry as compulsory subjects along with Mathematics/ Biology subject.",
  bpharm:
    "The candidate should have passed 10+2 examination or its equivalent examination with English as one of the subjects and Physics, Chemistry, Mathematics or Biology as optional subjects individually",
  mpharm:
    "B.Pharm passed from Indian university from an institution approved by Pharmacy Council of India.",
  lawUG:
    "Passed 10+2 or equivalent course in any discipline from recognised Board/ Council/ University with minimum 45% marks for general (open) category and 42% marks for OBC and 40% marks for SC/ST category",
  llb:
    "Passed Bachelor Degree minimum three years duration in any discipline from recognised University with minimum 45% marks for general (open) category and 42% marks for OBC and 40% marks for SC/ST category",
  lawPG:
    "Bachelor's Degree in Law from any recognised institute under BCI rules, 50% of Marks for Open and OBC, For SC and ST 45%.",
  scienceUG:
    "Passed 10+2 science or equivalent course from any recognized Board with minimum 45% marks for open and 40% marks for backward category students OR Three years Diploma from any recognised Board of Technical Education or its equivalent",
  bscMathDS:
    "10 + 2 with Mathematics as compulsory subject and 40% & 45% aggregate percentage for reserved category and general category respectively",
  bscChem:
    "10 + 2 with Chemistry as compulsory subject and 40 % & 45% aggregate percentage for reserved category and general category respectively",
  bscPhysics:
    "10 + 2 with Physics and Mathematics as compulsory subjects and 40 % & 45% aggregate percentage for reserved category and general category respectively",
  sciencePG:
    "Graduation from respective stream or equivalent course with minimum 50% marks for open and 45% marks for reserved category students",
  mscMath:
    "B.Sc. Mathematics / General B.Sc. with Mathematics as one of the major subjects / B.E. / B.Tech with aggregate 50% for general category or & 45 % for SC / ST / OBC",
  mscForensic:
    "Graduation in Forensic Science / B.Sc. in any branch of Science (Physics, Chemistry, Mathematics, Botany, Zoology, Biotechnology, Microbiology, Biochemistry, Bioinformatics, Biophysics, Anthropology / Medicine / B.Pharma with at least 50 % marks in Open Category and 45 % marks in reserved categories.",
  designUG:
    "Passed (10+2) or equivalent course in any discipline from a recognized Board/ Council/ University with a minimum of 45% marks for the general (open) category and 40% marks for the reserved category. OR Passed 10th plus Diploma in any stream from any institute.",
  beautyUG:
    "Passed 10+2 or equivalent course in any discipline from a recognised Board/ Council/ University with a minimum of 45% marks for the general (open) category and 40% marks for the reserved category. OR Passed 12th plus Diploma in Pharmacy from any institute.",
  designPG:
    "Graduation from any stream or equivalent professional course in any discipline from any recognised university with a minimum of 50% marks for general and open categories and 45% marks for students from reserved categories.",
};

/* ---------- PROGRAMME TABLES ---------- */

export const feeGroups = [
  {
    id: "soet-ug",
    school: "School of Engineering & Technology",
    schoolId: "soet",
    level: "UG",
    rows: [
      ["B.Tech (Aerospace Engineering)", "8", "4", "Sem", "engUG", "Rs. 1,30,000/-", "Rs. 10,000/-", "Rs. 1,40,000/-"],
      ["B.Tech (Civil Engineering)", "8", "4", "Sem", "engUG", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["B.Tech (Electrical Engineering)", "8", "4", "Sem", "engUG", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["B.Tech. (Electronics & Telecommunication)", "8", "4", "Sem", "engUG", "Rs. 1,00,000/-", "Rs. 10,000/-", "Rs. 1,10,000/-"],
      ["B.Tech (Mechanical Engineering)", "8", "4", "Sem", "engUG", "Rs. 90,000/-", "Rs. 10,000/-", "Rs. 1,00,000/-"],
      ["B.Tech (Aeronautical Engineering)", "8", "4", "Sem", "engUG", "Rs. 1,30,000/-", "Rs. 10,000/-", "Rs. 1,40,000/-"],
      ["B.Tech (Bio Technology)", "8", "4", "Sem", "engBiotech", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["B.Plan", "8", "4", "Sem", "bplan", "Rs. 90,000/-", "Rs. 10,000/-", "Rs. 1,00,000/-"],
    ],
  },
  {
    id: "soet-le",
    school: "School of Engineering & Technology",
    schoolId: "soet",
    level: "UG - Lateral Entry",
    rows: [
      ["B.Tech (Civil Engineering)", "6", "3", "Sem", "engLateral", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["B.Tech. (Electronics & Telecommunication)", "6", "3", "Sem", "engLateral", "Rs. 1,00,000/-", "Rs. 10,000/-", "Rs. 1,10,000/-"],
      ["B.Tech (Electrical Engineering)", "6", "3", "Sem", "engLateral", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["B.Tech (Aerospace Engineering)", "6", "3", "Sem", "engLateral", "Rs. 1,30,000/-", "Rs. 10,000/-", "Rs. 1,40,000/-"],
      ["B.Tech (Mechanical Engineering)", "6", "3", "Sem", "engLateral", "Rs. 90,000/-", "Rs. 10,000/-", "Rs. 1,00,000/-"],
    ],
  },
  {
    id: "soet-pg",
    school: "School of Engineering & Technology",
    schoolId: "soet",
    level: "PG",
    rows: [
      ["M.Tech Civil Engineering With Specialisation in", "4", "2", "Sem", "pgBachelor", "-", "-", "-"],
      ["a) Construction Management", "4", "2", "Sem", "pgBachelor", "Rs. 90,000/-", "Rs. 10,000/-", "Rs. 1,00,000/-"],
      ["b) Structural Engineering", "4", "2", "Sem", "pgBachelor", "Rs. 1,00,000/-", "Rs. 10,000/-", "Rs. 1,10,000/-"],
      ["c) Transportation Engineering & Planning", "4", "2", "Sem", "pgBachelor", "Rs. 1,00,000/-", "Rs. 10,000/-", "Rs. 1,10,000/-"],
      ["M. Tech Electrical Engineering With Specialisation in Power System", "4", "2", "Sem", "pgBachelor", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
      ["M. Tech in Design Engineering", "4", "2", "Sem", "pgBachelor", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
      ["M. Tech Mechanical Engineering", "4", "2", "Sem", "pgBachelor", "Rs. 75,000/-", "Rs. 10,000/-", "Rs. 85,000/-"],
      ["M. Tech in Environmental Engineering", "4", "2", "Sem", "envEng", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["M. Tech Valuation - (Civil) Land & Building", "4", "2", "Sem", "valuation", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["Master of Planning (Town and Country Planning)", "4", "2", "Sem", "mplan", "Rs. 1,30,000/-", "Rs. 10,000/-", "Rs. 1,40,000/-"],
      ["M. Tech Electrical Vehicles", "4", "2", "Sem", "mtechEV", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
    ],
  },
  {
    id: "socse-ug",
    school: "School of Computer Sciences & Engineering",
    schoolId: "socse",
    level: "UG",
    rows: [
      ["B. Tech. Computer Science & Engineering", "8", "4", "Sem", "engUG", "Rs. 1,70,000/-", "Rs. 10,000/-", "Rs. 1,80,000/-"],
      ["B.Tech. CSE - With Specialisation in", "8", "4", "Sem", "engUG", "-", "-", "-"],
      ["Cloud Technology and Information Security", "8", "4", "Sem", "engUG", "Rs. 1,95,000/-", "Rs. 10,000/-", "Rs. 2,05,000/-"],
      ["Cyber Security and Forensic", "8", "4", "Sem", "engUG", "Rs. 1,95,000/-", "Rs. 10,000/-", "Rs. 2,05,000/-"],
      ["Artificial Intelligence and Machine Learning", "8", "4", "Sem", "engUG", "Rs. 1,95,000/-", "Rs. 10,000/-", "Rs. 2,05,000/-"],
      ["Artificial Intelligence and Data Science", "8", "4", "Sem", "engUG", "Rs. 2,50,000/-", "Rs. 10,000/-", "Rs. 2,60,000/-"],
      ["Full Stack Development & Testing with AI & ML", "8", "4", "Sem", "engUG", "Rs. 2,25,000/-", "Rs. 10,000/-", "Rs. 2,35,000/-"],
      ["Robotics Process Automation", "8", "4", "Sem", "engUG", "Rs. 2,25,000/-", "Rs. 10,000/-", "Rs. 2,35,000/-"],
      ["Artificial Intelligence", "8", "4", "Sem", "engUG", "Rs. 2,12,500/-", "Rs. 10,000/-", "Rs. 2,22,500/-"],
      ["Cyber Forensic & Information Security", "8", "4", "Sem", "engUG", "Rs. 2,75,000/-", "Rs. 10,000/-", "Rs. 2,85,000/-"],
      ["Virtual & Augmented Reality", "8", "4", "Sem", "engUG", "Rs. 2,75,000/-", "Rs. 10,000/-", "Rs. 2,85,000/-"],
      ["B. Sc. Computer Science", "6", "3", "Sem", "bscCS", "Rs. 65,000/-", "Rs. 10,000/-", "Rs. 75,000/-"],
      ["BCA", "6", "3", "Sem", "bca", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
    ],
  },
  {
    id: "socse-le",
    school: "School of Computer Sciences & Engineering",
    schoolId: "socse",
    level: "UG - Lateral Entry",
    rows: [
      ["B. Tech. Computer Science & Engineering", "6", "3", "Sem", "engLateral", "Rs. 1,70,000/-", "Rs. 10,000/-", "Rs. 1,80,000/-"],
      ["B.Tech. CSE - With Specialisation in", "6", "3", "Sem", "engLateral", "-", "-", "-"],
      ["Cloud Technology and Information Security", "6", "3", "Sem", "engLateral", "Rs. 1,95,000/-", "Rs. 10,000/-", "Rs. 2,05,000/-"],
      ["Cyber Security and Forensic", "6", "3", "Sem", "engLateral", "Rs. 1,95,000/-", "Rs. 10,000/-", "Rs. 2,05,000/-"],
      ["Artificial Intelligence and Machine Learning", "6", "3", "Sem", "engLateral", "Rs. 1,95,000/-", "Rs. 10,000/-", "Rs. 2,05,000/-"],
    ],
  },
  {
    id: "socse-pg",
    school: "School of Computer Sciences & Engineering",
    schoolId: "socse",
    level: "PG",
    rows: [
      ["M. Tech. Computer Science & Engineering", "4", "2", "Sem", "pgBachelor", "-", "-", "-"],
      ["a) Cloud Technology and Information Security", "4", "2", "Sem", "pgBachelor", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["Software Development with AI & ML", "4", "2", "Sem", "pgBachelor", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["M.Tech in Robotics and Process Automation with AI & ML", "4", "2", "Sem", "pgBachelor", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["MCA", "4", "2", "Sem", "mca", "Rs. 75,000/-", "Rs. 10,000/-", "Rs. 85,000/-"],
    ],
  },
  {
    id: "socms-ug",
    school: "School of Commerce & Management Studies",
    schoolId: "socms",
    level: "UG",
    rows: [
      ["BBA With Specialisation in (Financial, Marketing, Human Resource Management, International Business)", "6", "3", "Sem", "anyStream10plus2", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
      ["BBA With Specialization in (Business Analytics)", "6", "3", "Sem", "anyStream10plus2", "Rs. 95,000/-", "Rs. 10,000/-", "Rs. 1,05,000/-"],
      ["BBA (HONS) With Specialisation in (Financial Services, Entrepreneurship)", "6", "3", "Sem", "anyStream10plus2", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["BBA (Aviation Management)", "6", "3", "Sem", "aviation", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["B.Com (with tally certification) With Specialisation in (Accounting and Finance, Costing)", "6", "3", "Sem", "bcom", "Rs. 29,000/-", "Rs. 6,000/-", "Rs. 35,000/-"],
      ["BBA (Digital Marketing)", "6", "3", "Sem", "anyStream10plus2", "Rs. 1,05,000/-", "Rs. 10,000/-", "Rs. 1,15,000/-"],
      ["BBA International Accounting & Finance (ACCA-UK)", "6", "3", "Sem", "anyStream10plus2", "Rs. 1,50,000/-", "Rs. 10,000/-", "Rs. 1,60,000/-"],
      ["BBA – Logistics and Supply Chain Management", "6", "3", "Sem", "anyStream10plus2", "Rs. 1,10,000/-", "Rs. 10,000/-", "Rs. 1,10,000/-"],
      ["BBA - Event Management and User Experience", "6", "3", "Sem", "anyStream10plus2", "Rs. 1,50,000/-", "Rs. 10,000/-", "Rs. 1,60,000/-"],
      ["BBA - Global Management", "6", "3", "Sem", "anyStream10plus2", "Rs. 1,40,000/-", "Rs. 10,000/-", "Rs. 1,50,000/-"],
      ["BBA - Hospitality Management", "6", "3", "Sem", "anyStream10plus2", "Rs. 1,50,000/-", "Rs. 10,000/-", "Rs. 1,60,000/-"],
    ],
  },
  {
    id: "socms-pg",
    school: "School of Commerce & Management Studies",
    schoolId: "socms",
    level: "PG",
    rows: [
      ["MBA (Business Analytics)", "4", "2", "Sem", "mbaAptitude", "Rs. 2,65,000/-", "Rs. 10,000/-", "Rs. 2,75,000/-"],
      ["MBA (Banking and Financial Services)", "4", "2", "Sem", "mbaAptitude", "Rs. 2,65,000/-", "Rs. 10,000/-", "Rs. 2,75,000/-"],
      ["MBA With Specialisation in", "4", "2", "Sem", "mbaGeneral", "-", "-", "-"],
      ["a) Human Resource Management", "4", "2", "Sem", "mbaGeneral", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["b) Financial Management", "4", "2", "Sem", "mbaGeneral", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["c) Marketing Management", "4", "2", "Sem", "mbaGeneral", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["d) International Business", "4", "2", "Sem", "mbaGeneral", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["e) Information Technology", "4", "2", "Sem", "mbaGeneral", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["f) Fintech & Data Analytics", "4", "2", "Sem", "mbaGeneral", "Rs. 1,35,000/-", "Rs. 10,000/-", "Rs. 1,45,000/-"],
      ["MBA – Logistics and Supply Chain Management", "4", "2", "Sem", "mbaGeneral", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["MBA – Entrepreneurship and Startup Management", "4", "2", "Sem", "mbaGeneral", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
      ["MBA 4.O With Specialisation", "4", "2", "Sem", "mbaGeneral", "-", "-", "-"],
      ["a) Artificial Intelligence", "4", "2", "Sem", "mbaGeneral", "Rs. 3,40,000/-", "Rs. 10,000/-", "Rs. 3,50,000/-"],
      ["b) Content Strategy", "4", "2", "Sem", "mbaGeneral", "Rs. 3,40,000/-", "Rs. 10,000/-", "Rs. 3,50,000/-"],
      ["c) Digital Transformation", "4", "2", "Sem", "mbaGeneral", "Rs. 3,40,000/-", "Rs. 10,000/-", "Rs. 3,50,000/-"],
    ],
  },
  {
    id: "sops-dip",
    school: "School of Pharmaceutical Sciences",
    schoolId: "sops",
    level: "Diploma",
    rows: [
      ["D.Pharm", "-", "2 Years", "Annual", "dpharm", "Rs. 80,000/-", "Rs. 5,000/-", "Rs. 85,000/-"],
    ],
  },
  {
    id: "sops-ug",
    school: "School of Pharmaceutical Sciences",
    schoolId: "sops",
    level: "UG",
    rows: [
      ["B.Pharm", "8", "4", "Sem", "bpharm", "Rs. 1,25,000/-", "Rs. 10,000/-", "Rs. 1,35,000/-"],
    ],
  },
  {
    id: "sops-pg",
    school: "School of Pharmaceutical Sciences",
    schoolId: "sops",
    level: "PG",
    rows: [
      ["M.Pharm (Pharmaceutics)", "4", "2", "Sem", "mpharm", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["M.Pharm (Pharmacology)", "4", "2", "Sem", "mpharm", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["M.Pharm Pharmaceutical Quality Assurance", "4", "2", "Sem", "mpharm", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
      ["M.Pharm Industrial Pharmacy", "4", "2", "Sem", "mpharm", "Rs. 1,20,000/-", "Rs. 10,000/-", "Rs. 1,30,000/-"],
    ],
  },
  {
    id: "sol-ug",
    school: "School of Law",
    schoolId: "sol",
    level: "UG",
    rows: [
      ["B.A.LLB (HONS)", "10", "5", "Sem", "lawUG", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
      ["B.B.A.LLB (HONS)", "10", "5", "Sem", "lawUG", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
      ["LLB (HONS)", "6", "3", "Sem", "llb", "Rs. 70,000/-", "Rs. 10,000/-", "Rs. 80,000/-"],
    ],
  },
  {
    id: "sol-pg",
    school: "School of Law",
    schoolId: "sol",
    level: "PG",
    rows: [
      ["LL.M (Criminal Law)", "4", "2", "Sem", "lawPG", "Rs. 50,000/-", "Rs. 10,000/-", "Rs. 60,000/-"],
      ["LLM (Constitutional & Administrative Law)", "4", "2", "Sem", "lawPG", "Rs. 50,000/-", "Rs. 10,000/-", "Rs. 60,000/-"],
      ["LLM (Corporate & Commercial Law)", "4", "2", "Sem", "lawPG", "Rs. 50,000/-", "Rs. 10,000/-", "Rs. 60,000/-"],
      ["LLM (Mediation Law)", "4", "2", "Sem", "lawPG", "Rs. 50,000/- + 2000/- (only for first year processing fees)", "Rs. 10,000/-", "Rs. 62,000/-"],
    ],
  },
  {
    id: "sos-ug",
    school: "School of Science",
    schoolId: "sos",
    level: "UG",
    rows: [
      ["B.Sc. Wine Technology", "6", "3", "Sem", "scienceUG", "Rs. 73,000/-", "Rs. 7,000/-", "Rs. 80,000/-"],
      ["B.Sc. Nanoscience and Nanotechnology", "6", "3", "Sem", "scienceUG", "Rs. 33,000/-", "Rs. 7,000/-", "Rs. 40,000/-"],
      ["B.Sc. Microbiology", "6", "3", "Sem", "scienceUG", "Rs. 34,000/-", "Rs. 6,000/-", "Rs. 40,000/-"],
      ["B.Sc. Forensic Science", "6", "3", "Sem", "scienceUG", "Rs. 75,000/-", "Rs. 10,000/-", "Rs. 85,000/-"],
      ["B.Sc. in Computational Mathematics and Data Science", "6", "3", "Sem", "bscMathDS", "Rs. 38,000/-", "Rs. 7,000/-", "Rs. 45,000/-"],
      ["B.Sc. in Chemistry", "6", "3", "Sem", "bscChem", "Rs. 23,000/-", "Rs. 7,000/-", "Rs. 30,000/-"],
      ["B.Sc. in Physics", "6", "3", "Sem", "bscPhysics", "Rs. 23,000/-", "Rs. 7,000/-", "Rs. 30,000/-"],
      ["B.Sc. Forensic Science and Criminology", "6", "3", "Sem", "scienceUG", "Rs. 1,00,000/-", "Rs. 10,000/-", "Rs. 1,10,000/-"],
    ],
  },
  {
    id: "sos-pg",
    school: "School of Science",
    schoolId: "sos",
    level: "PG",
    rows: [
      ["M. Sc. With Specialisation in", "4", "2", "Sem", "sciencePG", "-", "-", "-"],
      ["a) Chemistry (Organic/Analytical)", "4", "2", "Sem", "sciencePG", "Rs. 42,000/-", "Rs. 7,000/-", "Rs. 49,000/-"],
      ["b) Physics", "4", "2", "Sem", "sciencePG", "Rs. 12,000/-", "Rs. 7,000/-", "Rs. 19,000/-"],
      ["c) Microbiology", "4", "2", "Sem", "sciencePG", "Rs. 38,000/-", "Rs. 7,000/-", "Rs. 45,000/-"],
      ["d) Life Science", "4", "2", "Sem", "sciencePG", "Rs. 28,000/-", "Rs. 7,000/-", "Rs. 35,000/-"],
      ["e) Mathematics", "4", "2", "Sem", "mscMath", "Rs. 12,000/-", "Rs. 7,000/-", "Rs. 19,000/-"],
      ["M.Sc. Forensic Science", "4", "2", "Sem", "mscForensic", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
    ],
  },
  {
    id: "sod-ug",
    school: "School of Design",
    schoolId: "sod",
    level: "UG",
    rows: [
      ["B.Sc (Bachelor of Science) in Fashion & Apparel Design", "6", "3", "Sem", "designUG", "Rs. 75,000/-", "Rs. 10,000/-", "Rs. 85,000/-"],
      ["B.Sc. (Bachelor of Science) in Beauty Cosmetology", "6", "3", "Sem", "beautyUG", "Rs. 75,000/-", "Rs. 10,000/-", "Rs. 85,000/-"],
      ["B.Des (Bachelor of Design) in Communication Design", "8", "4", "Sem", "designUG", "Rs. 2,10,000/-", "Rs. 10,000/-", "Rs. 2,20,000/-"],
      ["B.Des (Bachelor of Design) in Product Design", "8", "4", "Sem", "designUG", "Rs. 2,10,000/-", "Rs. 10,000/-", "Rs. 2,20,000/-"],
      ["B.Des (Bachelor of Design) in Fashion & Lifestyle Design", "8", "4", "Sem", "designUG", "Rs. 2,10,000/-", "Rs. 10,000/-", "Rs. 2,20,000/-"],
      ["B.Des (Bachelor of Design) in Space & Interior Design", "8", "4", "Sem", "designUG", "Rs. 2,10,000/-", "Rs. 10,000/-", "Rs. 2,20,000/-"],
      ["B.Sc (Bachelor of Science) in Interior Design & Decoration", "6", "3", "Sem", "designUG", "Rs. 75,000/-", "Rs. 10,000/-", "Rs. 85,000/-"],
      ["B.Des (Bachelor of Design) AI & Intelligent Product Media Design", "6", "3", "Sem", "designUG", "Rs. 2,40,000/-", "Rs. 10,000/-", "Rs. 2,50,000/-"],
      ["B.Des (Bachelor of Design) Immersive Media and Game Design", "6", "3", "Sem", "designUG", "Rs. 2,40,000/-", "Rs. 10,000/-", "Rs. 2,50,000/-"],
      ["B.Des (Bachelor of Design) Human Computer Interaction Design", "6", "3", "Sem", "designUG", "Rs. 2,30,000/-", "Rs. 10,000/-", "Rs. 2,40,000/-"],
      ["B.Des (Bachelor of Design) Visual Communication Design", "6", "3", "Sem", "designUG", "Rs. 2,30,000/-", "Rs. 10,000/-", "Rs. 2,40,000/-"],
      ["B.Des (Bachelor of Design) Animation Design", "6", "3", "Sem", "designUG", "Rs. 2,30,000/-", "Rs. 10,000/-", "Rs. 2,40,000/-"],
    ],
  },
  {
    id: "sod-pg",
    school: "School of Design",
    schoolId: "sod",
    level: "PG",
    rows: [
      ["M.Sc (Master of Science) in Fashion & Apparel Design", "4", "2", "Sem", "designPG", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["M.Sc. (Master of Science) in Beauty Cosmetology", "4", "2", "Sem", "designPG", "Rs. 80,000/-", "Rs. 10,000/-", "Rs. 90,000/-"],
      ["M.Des (Master of Design) in User Experience Design", "4", "2", "Sem", "designPG", "Rs. 2,30,000/-", "Rs. 10,000/-", "Rs. 2,40,000/-"],
      ["M.Des (Master of Design) in Visual Communication Design", "4", "2", "Sem", "designPG", "Rs. 2,30,000/-", "Rs. 10,000/-", "Rs. 2,40,000/-"],
      ["M.Des (Master of Design) in Game Design", "4", "2", "Sem", "designPG", "Rs. 2,30,000/-", "Rs. 10,000/-", "Rs. 2,40,000/-"],
    ],
  },
];

export const schoolFilters = [
  { id: "all", label: "All Schools" },
  { id: "soet", label: "Engineering & Technology" },
  { id: "socse", label: "Computer Science & Engineering" },
  { id: "socms", label: "Commerce & Management" },
  { id: "sops", label: "Pharmaceutical Sciences" },
  { id: "sol", label: "Law" },
  { id: "sos", label: "Science" },
  { id: "sod", label: "Design" },
  { id: "phd", label: "Ph.D" },
];

/* ---------- GENERAL NOTES ---------- */

export const generalNotes = [
  "Admission Form and Prospectus Rs. 1000/- (One Time).",
  "Caution Money Rs. 1000/-",
  "Hostel Fees Rs. 1,10,000/- per annum + 5000 (Deposit Rs 5,000 at the time of Admission only on refundable basis) Minimum 4 Occupancy",
  "Transportation Fees as applicable based on Route and Pick Up Point.",
  "Uniform Cost Rs. 6000/-",
];

/* ---------- Ph.D ---------- */

export const phdEligibility =
  "Candidates for admission to the Ph.D. Programme shall have a Master's degree of a recognized University with at least 55% marks in aggregate or its equivalent grade 'B' in the UGC 7-point scale or an equivalent grade in a point scale wherever grading system is followed. A relaxation of 5% of marks, from 55% to 50%, or an equivalent relaxation of grade, may be allowed for those belonging to SC/ST/OBC (with non-creamy layer)/NT/SBC/PwD. Candidates who have cleared the M.Phil. Course work with at least 55% marks in aggregate or its equivalent grade 'B' in the UGC 7-point scale or an equivalent grade in a point scale wherever grading system is followed and successfully completing the M.Phil. Degree. A relaxation of 5% of marks, from 55% to 50%, or an equivalent relaxation of grade, may be allowed for those belonging to SC/ST/OBC (with non-creamy layer)/NT/SBC/PwD.";

export const phdRows = [
  ["Engineering & Application / Pharmacy / Management / Commerce / Law", "Minimum 3 Years", "Rs. 99,000/-", "Rs. 10,000/-", "Rs. 1,09,000/-"],
  ["Sciences / English / Fashion and Apparel Design / Beauty Cosmetology", "Minimum 3 Years", "Rs. 99,000/-", "Rs. 10,000/-", "Rs. 1,09,000/-"],
];

export const phdNotes = [
  "In addition to Academics & Examination fee they shall have to pay caution money deposit (Rs.10000, refundable) & registration fee (Rs.10000 non-refundable) at the time of admission as per norms of SUN.",
  "RAC fee (Rs.10000) is applicable as per norms of SUN.",
  "Thesis evaluation fee (Rs.50000) is applicable during final thesis submission as per norms of SUN.",
  "Extension of admission tenure above three years will incur extra fees in addition to the fee mentioned above as per norms of SUN.",
];
