// School of Engineering & Technology. Page text lives in ./raw/soet.json.
import raw from "./raw/soet.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/Banner.webp";
import heroImage from "../../../assets/images/home/schools/SOET.jpg";
import deanImage from "../../../assets/images/Dean_SOET.jpg";

import soetAbout from "../../../assets/images/campus.png";

import soetFees from "./feeData";
import soetFaculty from "./schoolfaculty";
import civilHod from "../../../assets/images/Dean_SOET.jpg";
const A_Y_2026 = "Starting from A.Y 2026";

export default buildSchool(raw, {
  code: "SOET",
  slug: "engineering-technology",
  heroImage,
  banner: { image: bannerImage, badge: "SOET", title: "School of Engineering and Technology" },
  deanImage,
   aboutImage: soetAbout,
     fees: soetFees,
     faculty: soetFaculty,

  groups: [
    {
      key: "undergraduate",
      label: "Undergraduate Programs",
      tab: "Undergraduate",
      items: [
        { title: "B.Tech. (Aerospace Engineering)", slug: "aerospace-engineering", departmentSlug: "aerospace-aeronautical", partner: "PARTNER NAME" }, // ← example: has a partner
        { title: "B.Tech. (Civil Engineering)", slug: "civil-engineering", departmentSlug: "civil" },
        { title: "B.Tech. (Electrical Engineering)", slug: "electrical-engineering", departmentSlug: "electrical" },
        { title: "B.Tech. (Mechanical Engineering)", slug: "mechanical-engineering", departmentSlug: "mechanical" },
        { title: "B.Tech. (Electronics & Telecommunication)", note: A_Y_2026, slug: "electronics-telecommunication", departmentSlug: "electronics-telecom" },
        { title: "B.Tech. (Aeronautical Engineering)", slug: "aeronautical-engineering", departmentSlug: "aerospace-aeronautical" },
        { title: "B.Tech. (Biotechnology)", slug: "biotechnology", departmentSlug: "biotechnology" },
        { title: "B.Plan", slug: "b-plan", departmentSlug: "planning" },
      ],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs",
      tab: "Postgraduate",
      items: [
        { title: "M.Tech. (Construction Management)", slug: "mtech-construction-management", departmentSlug: "civil" },
        { title: "M.Tech. (Environmental Engineering)", slug: "mtech-environmental-engineering", departmentSlug: "civil" },
        { title: "M.Tech. (Structural Engineering)", slug: "mtech-structural-engineering", departmentSlug: "civil" },
        { title: "M.Tech. (Transportation Engineering & Planning)", slug: "mtech-transportation-engineering-planning", departmentSlug: "civil" },
        { title: "M.Tech. Valuation (Land-Building)", note: A_Y_2026, slug: "mtech-valuation-land-building", departmentSlug: "civil" },
        { title: "Master of Planning (Town and Country Planning)", note: A_Y_2026, slug: "master-of-planning-town-country-planning", departmentSlug: "planning" },
        { title: "M.Tech. (Design Engineering)", slug: "mtech-design-engineering", departmentSlug: "mechanical" },
        { title: "M.Tech. (Electrical Power System)", slug: "mtech-electrical-power-system", departmentSlug: "electrical" },
        { title: "M.Tech. (Mechanical Engineering)", note: A_Y_2026, slug: "mtech-mechanical-engineering", departmentSlug: "mechanical" },
        { title: "M.Tech. (Electrical Vehicles)", note: A_Y_2026, slug: "mtech-electrical-vehicles", departmentSlug: "electrical", partner: "PARTNER NAME" }, // ← example: has a partner and a note
      ],
    },
  ],

  // Names exactly as the page lists them.
  placements: ["Datamatic", "Pistol Property", "Dhoot Transformation", "ABB", "Gebbs", "Atos", "Godrej", "Mahindra", "Infosys", "Amazon"],
});
