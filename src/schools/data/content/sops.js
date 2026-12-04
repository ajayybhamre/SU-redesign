// School of Pharmaceutical Sciences. Page text lives in ./raw/sops.json.
import raw from "./raw/sops.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/slider2.webp";
import heroImage from "../../../assets/images/home/schools/SOPS.jpg";
import deanImage from "../../../assets/images/Dean_SOPS.jpg";

export default buildSchool(raw, {
  code: "SOPS",
  slug: "pharma",
  heroImage,
  deanImage,
  banner: { image: bannerImage, badge: "SOPS", title: "School of Pharmacy & Paramedical Sciences" },

  groups: [
    {
      key: "diploma",
      label: "Diploma Programs",
      tab: "Diploma",
      items: [{ title: "D.Pharm", slug: "d-pharma" }],
    },
    {
      key: "undergraduate",
      label: "Undergraduate Programs",
      tab: "Undergraduate",
      items: [{ title: "B.Pharm", slug: "b-pharma" }],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs",
      tab: "Postgraduate",
      items: [
        { title: "M.Pharm (Pharmaceutics)", slug: "m-pharm-pharmaceutics" },
        { title: "M.Pharm (Pharmacology)", slug: "m-pharm-pharmacology" },
        { title: "M.Pharm Pharmaceutical Quality Assurance", slug: "m-pharm-pharmaceutical-quality-assurance" },
        { title: "M.Pharm Industrial Pharmacy", slug: "m-pharm-industrial-pharmacy" },
      ],
    },
  ],

  placements: ["IKS", "TCS", "Glenmark", "Cognizant", "Macleods", "Wockhardt"],
});
