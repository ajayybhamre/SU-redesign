// Course-specific content for: /computer-science/mca-master-in-computer-application
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/mca (not /public).
// Lab photos and the fee note are shared with the B.Tech CSE page (computer-science-engineering.js).
import cse from "./computer-science-engineering.js";
import courseStructure from "../../../../assets/pdfs/mca/course-structure.pdf";
import coPo from "../../../../assets/pdfs/mca/co-po-mca.pdf";

export default {
  overview: {
  "heading": "About Computer Applications",
  "body": [
    "Designed to provide a unique environment for adapting to the diverse disciplines of computer science, Sandip University's Master of Computer Applications (MCA) program aims to develop complete professionals in the IT industry.The MCA curriculum enables you to improve your foundation in computer engineering and provides you with the opportunity to acquire in-depth knowledge of a wide range of subjects. These factors make Sandip University as one of the best MCA colleges in Maharashtra.",
    "The program's emphasis is on understanding aspects of computing and the ability to apply computing principles to help students adapt to the work environment of the future. Under the guidance of Sandip University faculty, students get a hands-on approach.",
    "Guest talks, case studies and presentations are held from time to time to provide insight into the latest developments and happenings in the industry. Sandip University has made every effort to maintain her status as one of the best MCA colleges in Nashik."
  ]
},

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "MCA - Course Structure", url: courseStructure }],
  },

  outcomes: {
    heading: "PEO,PO,PSO,CO",
    groups: [
      {
        "heading": "Program Educational Objective",
        "items": [
          "PEO1: Apply their knowledge to solve real-world problems using Computer Applications",
          "PEO2: Get employment as Software Professional capable of undertaking software development matching with the current and future needs through technological innovations, and inter-disciplinary works.",
          "PEO3: Functions effectively as individuals and in any team at the workplace demonstrating ethical behavior, quality conscious Software Professional with sensitivity to the impact of technology on society.",
          "PEO4: Work with confidence, commitment, capabilities to grow technically, temperamentally as; highly technical professionals, project management team members and leaders etc., through their continued efforts for lifelong learning to remain up to date in their professional pursuits",
          "PEO5: Perform search, research and feasibility studies to develop; Project Planning Documents (PPDs), User Requirements Documents (URDs), Modules on Business Process Modeling (BPM), Software Requirements Document (SRD) etc., with awareness and adaptation of various models and to replace waterfall life cycle models by other alternatives like ‘Unified Process Model’ and Agile Software Development with abilities to; collect, analyze, translate end user requirements in to system and software requirements, architectural design etc."
        ]
      },
      {
        "heading": "Programme Outcome",
        "items": [
          "PO1: Computational Knowledge: Apply knowledge of computing fundamentals, computing specialization, mathematics, and domain knowledge appropriate for the computing specialization to the abstraction and conceptualization of computing models from defined problems and requirements.",
          "PO2: Problem Analysis: Identify, formulate, research literature, and solve complex computing problems reaching substantiated conclusions using fundamental principles of mathematics, computing sciences, and relevant domain disciplines.",
          "PO3: Design/ development of solutions: Design and evaluate solutions for complex computing problems, and design and evaluate systems, components, or processes that meet specified needs with appropriate consideration for public health and safety, cultural, societal, and environmental considerations.",
          "PO4: Conduct investigations of complex Computing problems: Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions.",
          "PO5: Modern tool usage: Create, select, adapt and apply appropriate techniques, resources, and modern computing tools to complex computing activities, with an understanding of the limitations",
          "PO6: Professional Ethics: Understand and commit to professional ethics and cyber regulations, responsibilities, and norms of professional computing practices",
          "PO7: Life-long Learning: Recognize the need, and have the ability, to engage in independent learning for continual development as a computing professional",
          "PO8: Project management and finance: Demonstrate knowledge and understanding of the computing and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments",
          "PO9: Communication Efficacy: Communicate effectively with the computing community, and with society at large, about complex computing activities by being able to comprehend and write effective reports, design documentation, make effective presentations, and give and understand clear instructions.",
          "PO10: Societal and Environmental Concern: Understand and assess societal, environmental, health, safety, legal, and cultural issues within local and global contexts, and the consequential responsibilities relevant to professional computing practices",
          "PO11: Individual and Team Work: Function effectively as an individual and as a member or leader in diverse teams and in multidisciplinary environments.",
          "PO12: Innovation and Entrepreneurship : Identify a timely opportunity and using innovation to pursue that opportunity to create value and wealth for the betterment of the individual and society at large."
        ]
      },
      {
        "heading": "Programme Specific Outcome",
        "items": [
          "PSO1: To design and develop effective algorithms for computer applications.",
          "PSO2: To apply security mechanisms for computer applications",
          "PSO3: To apply standard practices and techniques in software development."
        ]
      }
    ],
    cta: { label: "Download CO'S", url: coPo },
  },

  fees: {
  "heading": "Fee Structure & Eligibility",
  "programmes": [
    {
      "group": "School of Computer Sciences & Engineering (PG)",
      "title": "MCA",
      "facts": [
        {
          "label": "Semesters",
          "value": "4"
        },
        {
          "label": "Years",
          "value": "2"
        },
        {
          "label": "Mode",
          "value": "Sem"
        }
      ],
      "fees": [
        {
          "label": "Academic Fees Per Year (INR)",
          "value": "Rs 75,000 /-"
        },
        {
          "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
          "value": "Rs 10,000 /-"
        }
      ],
      "total": {
        "label": "Fees Per Year",
        "value": "Rs 85,000/-"
      },
      "eligibility": [
        "Passed BCA/B.Sc (Computer Science) / B.sc IT / B.E (CSE)/ B.Tech CSE / B.E (IT) / B.Tech IT or equivalent degree. Or Passed any graduation degree (e.g: B.E / B.Tech/ B.sc / B.Com. / B.A./ B.Voc./ etc) preferably with Mathematics at 10+2 level or at graduation level , Obtaining at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying examination. (for students having no Mathematics background compulsory bridge course will be framed by the respective university / Institution and additional bridge courses related to computer subjects as per the norms of the concerned University.)"
      ]
    }
  ],
    "itemsHeading": "Note:",
    "items": cse.fees.items
  },

  labs: cse.labs,

  career: {
    heading: "Careers Opportunities in Master In Computer Application",
    cards: [
  {
    "title": "Software Developer",
    "description": "Software developers play a fundamental role in building, testing, installing, and maintaining software systems for their customers. Software developers install new programs while also updating existing programs. They often use their analytical and problem-solving skills to meet business and client needs."
  },
  {
    "title": "Hardware Engineer",
    "description": "Hardware engineers control and manage the physical components of computer systems. They typically develop functional designs and innovative solutions for computers and other related technical devices. Their duties also include overseeing production processes, testing, installing, and repairing system building blocks such as keyboards, chips, circuits, and routers."
  },
  {
    "title": "Database Engineer",
    "description": "Database engineers create and maintain databases that store and organise data. Her tasks include ensuring the functionality of existing databases and configuring existing systems. A good knowledge of Structured Query Language (SQL) and analytics is usually helpful. It often helps to better perform the task of debugging the database and ensuring it serves the desired purpose."
  },
  {
    "title": "Cloud Architect",
    "description": "A cloud architect develops an organisation's computing strategy. This strategy includes cloud adoption planning, cloud application design, and cloud monitoring and management. A cloud architect's job is typically to process large amounts of data and design, develop, and maintain the remote servers that store that data."
  }
],
  },
};
