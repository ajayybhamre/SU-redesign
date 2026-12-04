// Content for /schools/computer-science/mtech-full-stack-development-testing-ai-ml  (M.Tech CSE - Full Stack Development & Testing with AI & ML)
// Migrated from https://www.sandipuniversity.edu.in/computer-science/mtech-full-Stack-development.php
// (scraped folder "mtech-full-stack-development"; the programme slug differs from the folder name).
//
// Images: shared SOCSE lab photos in src/assets/images/programs/computer-science/labs/.
// PDFs: the source's "Download CO'S" link is the shared UG file src/assets/pdfs/programs/computer-science/co-po-pso-ug.pdf
// (SOCSE-UG-CO-PO-PSO.pdf), so the UG CO file is used here.
// Source gaps: no hero banner/tagline, no syllabus PDF, no PEO/PO/PSO text, no Board of Studies
// and no lab description. The achievement table (FE/SE/TE-CTIS toppers) is copied verbatim from the
// CTIS page and repeated on other SOCSE pages. The "Software Development with AI & ML" label in the
// fee table is as published.

import { photosFrom } from "./assetHelpers.js";
import courseOutcomes from "../../../../assets/pdfs/programs/computer-science/co-po-pso-ug.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/computer-science/labs/*.jpg", { eager: true, import: "default" }),
  "SOCSE Laboratory",
);

export default {
  overview: {
    body: "Sandip University’s M.Tech in Full Stack Development with AI & ML in Nashik is a specialised postgraduate program. This program is ideal for students who want to learn about front end and back-end web development. They also learn to integrate artificial intelligence and machine learning. Students learn how to build huge and scalable applications while using smart automation tools to test them for any flaws. The faculty at Sandip University holds qualifications and work experience from top IITs and NITs. They mentor students with the help of an advanced curriculum. The curriculum includes the study of traditional coding and modern AI based engineering. Students also learn programming languages, database systems and cloud deployment strategies. They build technical skills in high-tech computer labs and training facilities. Sandip University’s 300+ acre campus has all the modern facilities for a dynamic student experience. The goal is to train future engineers who can take the full stack development industry ahead. Students are trained through industry exposure that includes workshops, seminars, guest lectures and compulsory internships. There is focus on soft skills as well to transform students into employable professionals. 100% placement assistance is provided to students at Sandip University. The Training and Placement Cell organise annual campus placement drives for graduates. Over 200 global recruitment partners participate in these placement drives to offer placements to Sandip University’s students. Choosing this program guarantees a career at the very forefront of global technological innovation.",
  },
  syllabus: {
    body: "Syllabus will be published soon.",
    links: [
      {
        label: "Syllabus",
        url: "#",
      },
    ],
  },
  outcomes: {
    body: "Programme outcomes will be updated soon.",
    cta: {
      label: "Download Course Outcomes (COs)",
      url: courseOutcomes,
    },
  },
  fees: {
    tables: {
      PG: {
        facts: [
          {
            label: "Duration",
            value: "2 Years / 4 Sem",
          },
          {
            label: "Mode",
            value: "Semester",
          },
          {
            label: "Academic Fees",
            value: "₹1,20,000 / year",
          },
          {
            label: "Special Fees",
            value: "₹10,000 / year",
            note: "Incl. Library & Examination Fees",
          },
          {
            label: "Total Fees",
            value: "₹1,30,000 / year",
          },
        ],
        eligibility: "Minimum 50% aggregate marks (45% for reserved categories as per norms), Bachelor’s degree in engineering/technology (B.E./B. Tech) in CSE / IT / ECE or related fields.",
      },
    },
    notes: [
      "Admission Form and Prospectus ₹1,000/- (one time).",
      "Caution Money ₹1,000/-.",
      "Hostel Fees ₹1,10,000/- per annum + ₹5,000 (deposit at the time of admission only, on refundable basis), minimum 4 occupancy.",
      "Transportation Fees as applicable based on route and pick-up point.",
      "Uniform Cost ₹6,000/-.",
    ],
  },
  labs: {
    images: labPhotos,
  },
  achievement: {
    table: {
      columns: [
        "Sr. No",
        "Specialisation",
        "Name of Student",
        "CGPA",
      ],
      rows: [
        [
          "1",
          "FE-CTIS",
          "Sandeep Maru",
          "8.7",
        ],
        [
          "1",
          "FE-CTIS",
          "Anjali Prasad",
          "8.6",
        ],
        [
          "1",
          "FE-CTIS",
          "Jayesh Kalamkar",
          "8.5",
        ],
        [
          "2",
          "SE-CTIS",
          "Avani Soni",
          "9.1",
        ],
        [
          "2",
          "SE-CTIS",
          "Sudhir Dubey",
          "8.95",
        ],
        [
          "2",
          "SE-CTIS",
          "Aniket Paul",
          "8.95",
        ],
        [
          "2",
          "SE-CTIS",
          "Akshay Patil",
          "8.4",
        ],
        [
          "3",
          "TE- CTIS",
          "Tejaswini Marathe",
          "8.9",
        ],
        [
          "3",
          "TE- CTIS",
          "Pooja Dhake",
          "8.81",
        ],
        [
          "3",
          "TE- CTIS",
          "Sakshi Gavali",
          "8.78",
        ],
      ],
    },
  },
  career: {
    cards: [
      {
        title: "AI Full Stack Developer",
        description: "AI full stack developers are tasked with building user-facing front end and server-facing back end web and mobile applications to create highly interactive applications.",
      },
      {
        title: "Test Automation Engineer",
        description: "These professionals design and maintain advanced testing systems that automate the testing of software applications to rule out bugs, speed and security flaws.",
      },
      {
        title: "DevOps and Cloud Engineer",
        description: "These professionals are responsible for maintaining cloud infrastructures which includes full stack applications and AI models to ensure that an app can sustain massive traffic spikes.",
      },
      {
        title: "AI Software Architect",
        description: "AI software architects are professionals who build structural blueprint for complicated corporate software to solve business problems in an efficient manner.",
      },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
