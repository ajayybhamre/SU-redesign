// Course-specific content for: /computer-science/mtech-cloud-technology-and-information-security
// Sections show in the order they are written here, and become the sidebar list.
// Text is as pasted from the main site. PDFs live in src/assets/pdfs/mtech-ctis (not /public).
// Lab photos and the fee note are shared with the B.Tech CSE page (computer-science-engineering.js).
import cse from "./computer-science-engineering.js";
import courseStructure from "../../../../assets/pdfs/mtech-ctis/course-structure-2025.pdf";
import coPo from "../../../../assets/pdfs/mtech-ctis/socse-mtech-co-po-pso.pdf";

export default {
  overview: {
  "heading": "About Cloud Technology and Information Security",
  "body": [
    "As the global IT sector continues to grow, there is an ever-expanding pool of well-trained and skilled professionals in the industry. Earning her M.Tech in Cloud Technology and Information Security will put you at the forefront of the ever-expanding IT industry. With several organisations constantly investing in cloud technology, there are many opportunities for a career in cloud technology and information security.",
    "Cloud technologies primarily help users store and share business data such as applications and files. In addition to storing and sharing, users can also transfer this data to remote locations if desired. Sandip University recognises the shortage of professional and qualified professionals with M.Tech in Cloud Technology and Information Security. That is why Sandip University has partnered with her ESDS to provide cutting-edge education to students, transforming them into employable professionals with deep practical and theoretical knowledge of cloud technology and information security. The program spans her two years and is divided into her four semesters which are complex and industry-oriented. Curriculum is designed to focus on many topics, including data centers, visualization techniques, operating systems, ethical hacking, cryptography, networking, computer forensics, cloud security, and more."
  ]
},

  curriculum: {
    title: "Curriculum",
    heading: "Curriculum",
    links: [{ label: "M.Tech. Cloud Technology and Information Security - Course Structure 2025", url: courseStructure }],
  },

  outcomes: {
    heading: "PEO,PO,PSO,CO",
    groups: cse.outcomes.groups, // identical to B.Tech CSE
    cta: { label: "Download PG CO'S", url: coPo },
  },

  fees: {
  "heading": "Fee Structure & Eligibility",
  "programmes": [
    {
      "group": "School of Computer Sciences & Engineering (PG)",
      "title": "M.Tech. Cloud Technology and Information Security",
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
          "value": "Rs 80,000/-"
        },
        {
          "label": "Special Fees (Incl. Library Fee & Examination Fees) Per Year (INR)",
          "value": "Rs 10,000 /-"
        }
      ],
      "total": {
        "label": "Fees Per Year",
        "value": "Rs 90,000/-"
      },
      "eligibility": [
        "Passed Bachelor’s Degree or equivalent in the relevant field.",
        "OR",
        "Obtained at least 50% marks (45% marks in case of candidates belonging to reserved category) in the qualifying Examination."
      ]
    }
  ],
    "itemsHeading": "Note:",
    "items": cse.fees.items
  },

  labs: cse.labs,

  career: {
    heading: "Careers Opportunities in Cloud Technology and Information Security",
    cards: [
  {
    "title": "Cloud Administrator",
    "description": "These professionals manage the organisation's cloud footprint and infrastructure. Create, enforce, and update policies for employee and user access to cloud services. Establish security protocols and policies. Monitor and ensure uptime. Evaluate the need for technology updates."
  },
  {
    "title": "Cloud Security Analyst",
    "description": "Cloud security analysts are responsible for ensuring the integrity and security of an organisation's cloud presence. This is done by assessing threats, building defenses against them, preventing data breaches, protecting data, and patching security gaps when breaches occur."
  },
  {
    "title": "Cloud Network Engineer",
    "description": "In this role, an IT professional designs and maintains an organisation's cloud services through a specific department or company-wide network. A cloud network engineer's responsibilities may overlap with those of a cloud architect or engineer. You may be asked to identify new cloud providers, assess business needs, or propose cloud-based platforms."
  },
  {
    "title": "Cloud Support Engineer",
    "description": "Where there is technology, there will inevitably be problems. A cloud support engineer is a troubleshooting expert who typically supports her B2B customers, not the ultimate end-user. In addition to providing on-demand support, cloud support engineers are often responsible for creating users and training her manuals, tutorials, FAQs, and help her guides. Good communication skills and experience in technical support and debugging are required."
  }
],
  },
};
