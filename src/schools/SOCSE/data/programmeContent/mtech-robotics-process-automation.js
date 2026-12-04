// Content for /schools/computer-science/mtech-robotics-process-automation  (M.Tech CSE - Robotics Process Automation)
// Migrated from https://www.sandipuniversity.edu.in/computer-science/mtech-robotic-process-automation.php
// (scraped folder "mtech-robotic-process-automation"; the programme slug differs from the folder name).
//
// Images: shared SOCSE lab photos in src/assets/images/programs/computer-science/labs/.
// PDFs: the source's "Download CO'S" link is the shared UG file src/assets/pdfs/programs/computer-science/co-po-pso-ug.pdf
// (SOCSE-UG-CO-PO-PSO.pdf), so the UG CO file is used here.
// Source gaps: no hero banner/tagline, no syllabus PDF, no PEO/PO/PSO text, no Board of Studies
// and no lab description. The achievement table (FE/SE/TE-CTIS toppers) is copied verbatim from the
// CTIS page and repeated on other SOCSE pages. The fee-table programme label reads "M.Tech in
// Robotics and Process Automation with AI & ML" as published.

import { photosFrom } from "./assetHelpers.js";
import courseOutcomes from "../../../../assets/pdfs/programs/computer-science/co-po-pso-ug.pdf";

const labPhotos = photosFrom(
  import.meta.glob("../../../../assets/images/programs/computer-science/labs/*.jpg", { eager: true, import: "default" }),
  "SOCSE Laboratory",
);

export default {
  overview: {
    body: "Today’s top IT companies are looking for innovators who can automate the future. Sandip University offers a futuristic M.Tech Robotics Process Automation in Nashik for future engineers. This advanced program is designed for those who want to master the art of developing digital labour. Students learn how to design and manage sophisticated software robots that can handle complex business tasks. What sets this M.Tech program at Sandip University apart is our deep focus on research and high-level strategy. Students learn how to architect entire automation systems for large-scale industries. Students will also train in advanced research labs and work on projects that combine RPA with Artificial Intelligence and Cognitive Computing. Expert faculty with years of industry and academic experience train students to become innovative thinkers and creators. Graduates from Sandip University move beyond entry-level coding into high-level roles such as Automation Architect or RPA Consultant. Graduates gain 100% placement assistance with top-tier multinational companies that are looking to recruit automation experts. Join us and become the expert who builds the workforce of tomorrow!",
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
        eligibility: "Bachelor’s degree in engineering/technology (B.E./B. Tech) in CSE / IT / ECE or related fields and Minimum 50% aggregate marks (45% for reserved categories as per norms).",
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
        title: "RPA Solution Architect",
        description: "RPA solution architects are professionals who design technical blueprint that is used to automate an organisation’s operations in a safe and efficient manner.",
      },
      {
        title: "Automation Strategy Consultant",
        description: "Automation strategy consultants are hired to advise companies on how they can implement digital assistants into their operations to save time and money in the long run.",
      },
      {
        title: "Head of Automation",
        description: "Head of automation is someone who heads a whole team of professionals and engineers within an organisation to oversee the smooth running of automation projects.",
      },
      {
        title: "Research and Development Scientist",
        description: "Research and development scientists work in labs to develop automation systems that can be integrated with dynamic technologies to boost productivity.",
      },
    ],
  },
  board: {
    body: "Board of Studies details will be updated soon.",
  },
};
