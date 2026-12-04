// School of Computer Sciences & Engineering. Page text lives in ./raw/socse.json.
import raw from "./raw/socse.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/slider2.webp";
import heroImage from "../../../assets/images/home/schools/SOCSE.jpg";

const A_Y_2026 = "Starting from A.Y 2026";

export default buildSchool(raw, {
  code: "SOCSE",
  slug: "computer-science",
  heroImage,
  banner: { image: bannerImage, badge: "SOCSE", title: "School of Computer Science & Engineering" },

  // The school page has no "Events / Reports" section; event reports live on the Explore SOCSE page.
  showEvents: false,

  groups: [
    {
      key: "undergraduate",
      label: "Undergraduate Programs",
      tab: "Undergraduate",
      items: [
        {
          title: "B.Tech Computer Science & Engineering",
          slug: "computer-science-engineering",
          specialisationLabel: "B.Tech CSE – Specialisation in:",
          specializations: [
            { title: "Cloud Technology and Information Security", note: A_Y_2026, slug: "computer-science-engineering-cloud-technology-information-security" },
            { title: "Cyber Security and Forensics", note: A_Y_2026, slug: "computer-science-engineering-cyber-security-forensics" },
            { title: "Artificial Intelligence and Machine Learning", slug: "computer-science-engineering-artificial-intelligence-machine-learning" },
            { title: "AI and Data Science (AI/DS)", slug: "computer-science-engineering-ai-data-science" },
            { title: "Full Stack Developement & Testing With AI & Ml", slug: "computer-science-engineering-full-stack-development-testing-ai-ml" },
            { title: "Robotics Process Automation", slug: "computer-science-engineering-robotics-process-automation" },
            { title: "Artificial Intelligence", slug: "computer-science-engineering-artificial-intelligence" },
            { title: "Cyber Forensic & Information Security.", slug: "computer-science-engineering-cyber-forensic-information-security" },
            { title: "Virtual & Augmented Reality", slug: "computer-science-engineering-virtual-augmented-reality" },
          ],
        },
        { title: "B. Sc. (Computer Science) specialisation in AI, ML & VR", slug: "computer-science-ai-ml-vr" },
        { title: "BCA", slug: "bca" },
      ],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs",
      tab: "Postgraduate",
      items: [
        {
          title: "M.Tech CSE",
          slug: "mtech-computer-science-engineering",
          noPage: true, // no M.Tech CSE course page: only its three specialisations have pages
          specialisationLabel: "M.Tech CSE – Specialisation in:",
          specializations: [
            { title: "M.Tech. Cloud Technology and Information Security", note: A_Y_2026, slug: "mtech-cloud-technology-information-security" },
            { title: "Full Stack Development & Testing With AI & Ml", slug: "mtech-full-stack-development-testing-ai-ml" },
            { title: "Robotics Process Automation", slug: "mtech-robotics-process-automation" },
          ],
        },
        { title: "MCA", slug: "mca" },
      ],
    },
  ],

  placements: ["IBM", "Oracle", "Deloitte", "Marvell", "Amazon", "Bosch", "Intel"],
});
