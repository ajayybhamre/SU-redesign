// School of Law. Page text lives in ./raw/sol.json.
import raw from "./raw/sol.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/slider2.webp";
import heroImage from "../../../assets/images/home/schools/SOL.jpg";

export default buildSchool(raw, {
  code: "SOL",
  slug: "law",
  heroImage,
  banner: { image: bannerImage, badge: "SOL", title: "School of Law" },

  groups: [
    {
      key: "undergraduate",
      label: "Undergraduate Programs",
      tab: "Undergraduate",
      items: [
        { title: "BA LL.B. (Hons)", slug: "ba-llb-hons" },
        { title: "BBA LL.B. (Hons)", slug: "bba-llb-hons" },
        { title: "LL.B. (Hons)", slug: "llb-hons" },
      ],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs",
      tab: "Postgraduate",
      items: [
        { title: "LLM (Criminal Law)", slug: "llm-criminal-law" },
        { title: "LLM (Constitutional & Administrative Law)", slug: "llm-constitutional-administrative-law" },
        { title: "LLM (Corporate & Commercial Law)", slug: "llm-corporate-commercial-law" },
        { title: "LLM (Mediation Law)", slug: "llm-mediation-law" },
      ],
    },
    {
      key: "research",
      label: "Research Centre",
      tab: "Research Centre",
      items: [{ title: "Research Centre", slug: "research-centre" }],
    },
  ],

  placements: ["ICICI Bank", "Facebook", "KPMG", "Amazon", "JP Morgan"],
});
