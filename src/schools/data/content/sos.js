// School of Science. Page text lives in ./raw/sos.json.
import raw from "./raw/sos.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/slider2.webp";
import heroImage from "../../../assets/images/home/schools/SOS.jpg";

export default buildSchool(raw, {
  code: "SOS",
  slug: "science",
  heroImage,
  banner: { image: bannerImage, badge: "SOS", title: "School of Sciences" },
  // The dean's message ends with name, title, school, university, email and mobile lines.
  deanSignatureCount: 6,

  groups: [
    {
      key: "undergraduate",
      label: "Undergraduate Programs",
      tab: "Undergraduate",
      items: [
        { title: "B.Sc. (Microbiology)", slug: "bsc-microbiology" },
        { title: "B.Sc. (Forensic Science)", slug: "bsc-forensic-science" },
        { title: "B.Sc. (Chemistry)", slug: "bsc-chemistry" },
        { title: "B.Sc. (Physics)", slug: "bsc-physics" },
        { title: "B.Sc. (Computational Mathematics and Data Science)", slug: "bsc-computational-mathematics-data-science" },
        { title: "B.Sc. Wine Technology", slug: "bsc-wine-technology" },
        { title: "B.Sc. Nanoscience and Nanotechnology", slug: "bsc-nanoscience-nanotechnology" },
        { title: "B.Sc Forensic Science and Criminology", slug: "bsc-forensic-science-criminology" },
      ],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs",
      tab: "Postgraduate",
      items: [
        { title: "M.Sc. (Life Science)", slug: "msc-life-science" },
        { title: "M.Sc. (Physics)", slug: "msc-physics" },
        { title: "M.Sc. (Microbiology)", slug: "msc-microbiology" },
        { title: "M.Sc. (Organic Chemistry)", slug: "msc-organic-chemistry" },
        { title: "M.Sc. (Analytical Chemistry)", slug: "msc-analytical-chemistry" },
        { title: "M.Sc. (Mathematics)", slug: "msc-mathematics" },
        { title: "M.Sc. (Forensic Science)", slug: "msc-forensic-science" },
      ],
    },
  ],

  // "Eblrit" is how the page's logo file is named; check it against the real company name.
  placements: ["Cisco", "Honeywell", "Mankind", "Eblrit", "Biocon", "Bharat Biotech"],
});
