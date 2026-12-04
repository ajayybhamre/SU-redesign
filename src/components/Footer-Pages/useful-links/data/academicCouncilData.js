/* =========================================
   ACADEMIC COUNCIL MEMBERS
   Source: https://www.sandipuniversity.edu.in/acm.php
   member: { name, detail (array of lines), role, phone, email }
========================================= */

const m = (name, detail, role, phone, email) => ({
  name,
  detail,
  role,
  phone: phone || "",
  email: email || "",
});

export const academicCouncil = [
  {
    category: "The Vice-Chancellor; Chairperson",
    members: [
      m("Prof. (Dr.) Pawan Bhaladhare", [], "Chairperson", "+91 9545453250", "vc@sandipuniversity.edu.in"),
    ],
  },
  {
    category: "The Deans of the faculties",
    members: [
      m("Dr. Prakash Burade", ["Associate Dean,", "School of Engineering and Technology"], "Member", "+91 8007722996", "associate.deanengg@sandipuniversity.edu.in"),
      m("Dr. Rupali Khaire", ["Dean, School of Commerce and Management Sciences"], "Member", "+91 9423970555", "deanmgt@sandipuniversity.edu.in"),
      m("Dr. Sharvari Vaidya", ["Dean, School of Law and chairperson of BOS"], "Member", "+91 9923699759", "deanlaw@sandipuniversity.edu.in"),
      m("Dr. Abhijeet Dattatraya Kulkarni", ["Dean, School of Pharmaceutical Sciences and chairperson of BOS"], "Member", "+91 9021038338", "deanpharmacy@sandipuniversity.edu.in"),
      m("Dr. Vijay Birari", ["IQAC coordinator"], "Member", "+91 8983788057", "diriqac@sandipuniversity.edu.in"),
      m("Dr. Pawan Bhaladhare", ["Professor & Associate Dean,", "School of Computer Sciences and Engineering and chairperson of BOS"], "Member", "+91 8007195089", "hodcse@sandipuniversity.edu.in"),
      m("Dr. Vaibhav Sonaje", ["Associate Professor & Associate Dean,", "School of Computer Sciences and Engineering (Application) and chairperson of BOS"], "Member", "+91 9890475887", "hodcsa@sandipuniversity.edu.in"),
      m("Dr. Nissar Reshi", ["Associate Dean, School of Science"], "Member", "+91 9545451268", "deansci@sandipuniversity.edu.in"),
      m("Dr. Vibha Kapoor", ["Dean, School of Design and chairperson of BOS"], "Member", "+91 7711953953", "associatedean.sofdbcid@sandipuniversity.edu.in"),
      m("Dr. Dnyandeo D. Shinde", ["Associate Dean, Curriculum Development"], "Member", "+91 9545453228", "cd.associatedean@sandipuniversity.edu.in"),
      m("Dr. Sachin Mulay", ["Associate Dean, Ph.d. Programme"], "Member", "+91 9960533677", "phd.associatedean@sandipuniversity.edu.in"),
    ],
  },
  {
    category: "The Chairperson of the Board of Studies",
    members: [
      m("Dr. Swati Patil", ["Associate Professor & HOD,", "Department of Civil Engineering,", "School of Engineering & Technology"], "Member", "+91 9422841003", "hodcivil@sandipuniversity.edu.in"),
      m("Dr. Vishal Sulakhe", ["Associate Professor & HOD,", "Department of Mechanical Engineering, School of Engineering & Technology"], "Member", "+91 9764775244", "hodmechanical@sandipuniversity.edu.in"),
      m("Dr. Mayur Barman", ["Associate Professor & HOD,", "Department of Electrical Electronics Engineering, School of Engineering & Technology"], "Member", "+91 6002980530", "hodelectrical@sandipuniversity.edu.in"),
      m("Mr. Yogesh Bhavarkar", ["Assistant Professor,", "Department of Aero Engineering, School of Engineering & Technology"], "Member", "+91 7709105545", "hodaerospace@sandipuniversity.edu.in"),
      m("Ms. Komal Kalaskar", ["Assistant Professor,", "Department of Forensic Science, School of Science"], "Member", "+91 7057769126", "komal.kalaskar@sandipuniversity.edu.in"),
      m("Dr. Mahendra Shinde", ["Associate Professor & HOD, Department of First Year, School of Engineering and Technology"], "Member", "+91 9420600626", "fehod@sandipuniversity.edu.in"),
      m("Dr. Renu Pathak", ["Professor,", "Department of Mathematics, School of Science"], "Member", "+91 9423912960", "renu.pathak@sandipuniversity.edu.in"),
      m("Dr. Parag Chavan", ["Assistant Professor,", "Department of Chemistry, School of Science"], "Member", "+91 8975365918", "leena.patil@sandipuniversity.edu.in"),
      m("Dr. Abhishek Kakade", ["Associate Professor,", "Department of Physics & Forensic Science, School of Science"], "Member", "+91 7387774703", "abhishek.kakade@sandipuniversity.edu.in"),
      m("Dr. Sandip Wagh", ["Assistant Professor,", "Department of Biological Sciences, School of Science"], "Member", "+91 9325313681", "sandip.wagh@sandipuniversity.edu.in"),
      m("Dr. Mohini Gurav", ["Associate Professor & HOD (I/c.),", "Department of English and Languages, School of Engineering and Technology"], "Member", "+91 9850834746", "hod.humanities@sandipuniversity.edu.in"),
    ],
  },
  {
    category: "Two persons nominated by the Vice Chancellor from the Industry",
    members: [
      m("Mr. Shrinivasan", ["Senior Manager", "Mahindra and Mahindra, Nashik"], "Member"),
      m("Ms. Ajay Navgale", ["Managing Director, Centralogics", "Nashik"], "Member"),
    ],
  },
  {
    category: "Four academicians/scientists nominated by the President",
    members: [
      m("Dr. Sudeep Thepade", ["Pro-VC", "Pimpari Chinchvad University, Pune"], "Member"),
      m("Dr. Pratima P. Wagh", ["Principal", "SVKT college, Deolali Camp, Nashik"], "Member"),
      m("Dr. Mrinal Raste", ["Ex. VC", "Symbiosis University, Pune"], "Member"),
      m("Dr. Arun H. Gaikwad", ["Principal", "Sangamner College, Sangamner"], "Member", "+91 9822817161", "ahgaikwad@sangamnercollege.edu.in"),
    ],
  },
  {
    category: "The permanent invitee",
    members: [
      m("Dr. Vijay M. Birari", ["Controller of Examinations"], "Member", "+91 8956523875", "coe@sandipuniversity.edu.in"),
    ],
  },
  {
    category: "The Registrar",
    members: [
      m("Mr. Pravin H. Bharati", ["Registrar"], "Member Secretary", "+91 7030935155", "registrar@sandipuniversity.edu.in"),
    ],
  },
];
