/*
  Adjunct Faculty — content copied from
  https://www.sandipuniversity.edu.in/adjunct-faculty.php
  Images live in src/assets/images/adjunct-faculty/
*/
import img1 from "../../../assets/images/adjunct-faculty/img1.png";
import img2 from "../../../assets/images/adjunct-faculty/img2.png";
import shaqib from "../../../assets/images/adjunct-faculty/shaqib.png";
import mona from "../../../assets/images/adjunct-faculty/mona.png";
import img4 from "../../../assets/images/adjunct-faculty/img4.png";
import img6 from "../../../assets/images/adjunct-faculty/img6.png";
import img7 from "../../../assets/images/adjunct-faculty/img7.png";
import img8 from "../../../assets/images/adjunct-faculty/img8.png";
import img9 from "../../../assets/images/adjunct-faculty/img9.png";
import img10 from "../../../assets/images/adjunct-faculty/img10.png";
import alexia from "../../../assets/images/adjunct-faculty/alexia.png";
import suman from "../../../assets/images/adjunct-faculty/suman.png";
import imgDash1 from "../../../assets/images/adjunct-faculty/img-1.png";
import imgDash2 from "../../../assets/images/adjunct-faculty/img-2.png";
import imgDash3 from "../../../assets/images/adjunct-faculty/img-3.png";
import faculty1 from "../../../assets/images/adjunct-faculty/faculty1.png";
import amira from "../../../assets/images/adjunct-faculty/amira.jpg";

/* designation: string | null, affiliation: string[] (one line each), country */
export const adjunctFaculty = [
  {
    name: "Prof. Dr. Rafał Czachor",
    image: img1,
    designation: "Associate Professor",
    affiliation: ["Faculty of Social and Technical Sciences", "Jan Wyżykowski University"],
    country: "Poland",
  },
  {
    name: "Haipeng Liu",
    image: img2,
    designation: "Visiting Professor",
    affiliation: ["Universidad Santa Paula"],
    country: "Costa Rica",
  },
  {
    name: "Dr. Shafiq Ur Rehman",
    image: shaqib,
    designation: "Senior Lecturer (EFL)",
    affiliation: ["University of Doha Science & Technology"],
    country: "Qatar",
  },
  {
    name: "Dr. Mona Taman",
    image: mona,
    designation: "Chief Technology Officer (CTO)",
    affiliation: ["Prime Consultant for Consultations"],
    country: "Doha, Qatar",
  },
  {
    name: "Luis Miguel Oliveira de Barros Cardoso",
    image: img4,
    designation: "Adjunct Professor",
    affiliation: ["Polytechnic Institute of Portalegre"],
    country: "Portugal",
  },
  {
    name: "Mohamed Omar",
    image: img6,
    designation: "Head of Medical Research",
    affiliation: ["CXAI Technology", "Catherine Dimitrideus"],
    country: "Cyprus",
  },
  {
    name: "Dr. Muthmainnah",
    image: img7,
    designation: "Teaching Assistant",
    affiliation: ["Department of Education", "Aligarh Muslim University Malappuram Centre"],
    country: "Kerala, India",
  },
  {
    name: "Roman Danel",
    image: img8,
    designation: "Faculty Member",
    affiliation: [
      "VŠTE in České Budějovice",
      "Faculty of Technology",
      "Department of Mechanical Engineering",
    ],
    country: "Czech Republic",
  },
  {
    name: "Zuzana Palkova",
    image: img9,
    designation: "Professor",
    affiliation: ["University of Technology and Economics in České Budějovice"],
    country: "Czech Republic",
  },
  {
    name: "Rhodora G. Magan",
    image: img10,
    designation: "Associate Professor V",
    affiliation: [
      "University Director of Internationalization and ASEAN Integration",
      "Presidential Strategist for Global Discourse Leadership",
      "Cebu Technological University",
    ],
    country: "Philippines",
  },
  {
    name: "Dr. Alexis Arizabal-Enriquez",
    image: alexia,
    designation: "Professor IV",
    affiliation: [
      "Deputy Research Director for Creative Work",
      "Abra State Institute of Sciences and Technology",
      "(Deemed-to-be University of Abra)",
    ],
    country: "Philippines",
  },
  {
    name: "Dr. Suman Prasanna",
    image: suman,
    designation: "Chief Architect",
    affiliation: ["Credence ID"],
    country: "USA",
  },
  {
    name: "Dr. Göksel Coşkun",
    image: imgDash1,
    designation: "Academic Staff Member",
    affiliation: ["Osmaniye Korkut Ata University"],
    country: "Turkiye",
  },
  {
    name: "Dr. Mitsunori Hirogaki",
    image: imgDash2,
    designation: "Associate Professor",
    affiliation: ["Graduate School of Economics, Kyushu University"],
    country: "Japan",
  },
  {
    name: "Dr. Zdzislaw Polkowski",
    image: imgDash3,
    designation: null,
    affiliation: ["Jan Wyzykowski University"],
    country: "Poland",
  },
  {
    name: "Dr. Beata Szymańska-Waczyńska",
    image: faculty1,
    designation: "Lecturer in Management",
    affiliation: ["Jan Wyzykowski University"],
    country: "Poland",
  },
  {
    name: "Dr. Amira Hassan Elfekky",
    image: amira,
    designation: "Lecturer",
    affiliation: ["Faculty of Graduate Studies for Statistical Research, Cairo University"],
    country: "Egypt",
  },
];

/* Flag icons (flagcdn.com, 80px wide) keyed by the country text used above */
import flagPl from "../../../assets/images/adjunct-faculty/flags/pl.png";
import flagCr from "../../../assets/images/adjunct-faculty/flags/cr.png";
import flagQa from "../../../assets/images/adjunct-faculty/flags/qa.png";
import flagPt from "../../../assets/images/adjunct-faculty/flags/pt.png";
import flagCy from "../../../assets/images/adjunct-faculty/flags/cy.png";
import flagIn from "../../../assets/images/adjunct-faculty/flags/in.png";
import flagCz from "../../../assets/images/adjunct-faculty/flags/cz.png";
import flagPh from "../../../assets/images/adjunct-faculty/flags/ph.png";
import flagUs from "../../../assets/images/adjunct-faculty/flags/us.png";
import flagTr from "../../../assets/images/adjunct-faculty/flags/tr.png";
import flagJp from "../../../assets/images/adjunct-faculty/flags/jp.png";
import flagEg from "../../../assets/images/adjunct-faculty/flags/eg.png";

export const countryFlags = {
  Poland: flagPl,
  "Costa Rica": flagCr,
  Qatar: flagQa,
  "Doha, Qatar": flagQa,
  Portugal: flagPt,
  Cyprus: flagCy,
  "Kerala, India": flagIn,
  "Czech Republic": flagCz,
  Philippines: flagPh,
  USA: flagUs,
  Turkiye: flagTr,
  Japan: flagJp,
  Egypt: flagEg,
};
