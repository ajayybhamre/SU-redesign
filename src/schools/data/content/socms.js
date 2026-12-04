// School of Commerce & Management Studies. Page text lives in ./raw/socms.json.
import raw from "./raw/socms.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/slider2.webp";
import heroImage from "../../../assets/images/home/schools/SOCMS.jpg";
import deanImage from "../../../assets/images/Dean_SOCMS.jpg";

export default buildSchool(raw, {
  code: "SOCMS",
  slug: "management",
  heroImage,
  deanImage,
  banner: { image: bannerImage, badge: "CMS", title: "School of Commerce & Management Studies" },

  groups: [
    {
      key: "undergraduate",
      label: "Undergraduate Programs (Intake)",
      tab: "Undergraduate",
      items: [
        {
          title: "BBA",
          slug: "bba",
          seats: "120 Seats",
          specializations: [
            { title: "Financial Management", slug: "bba-financial-management" },
            { title: "Marketing Management", slug: "bba-marketing-management" },
            { title: "Human Resource Management", slug: "bba-human-resource-management" },
            { title: "International Business", slug: "bba-international-business" },
            { title: "Digital Marketing", slug: "bba-digital-marketing" },
            { title: "International Accounting & Finance (ACCA-UK)", slug: "bba-international-accounting-finance-acca-uk" },
          ],
        },
        { title: "B.Com", slug: "bcom", seats: "30 Seats" },
      ],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs (Intake)",
      tab: "Postgraduate",
      items: [
        {
          title: "M.B.A.",
          slug: "mba",
          seats: "60 Seats",
          specializations: [
            { title: "Marketing Management", slug: "mba-marketing-management" },
            { title: "Financial Management", slug: "mba-financial-management" },
            { title: "Human Resource Management", slug: "mba-human-resource-management" },
            { title: "International Business", slug: "mba-international-business" },
            { title: "Fintech & Data Analytics", slug: "mba-fintech-data-analytics" },
            { title: "MBA – Logistics and Supply Chain Management", slug: "mba-logistics-supply-chain-management" },
            { title: "MBA – Entrepreneurship and Startup Management", slug: "mba-entrepreneurship-startup-management" },
          ],
        },
        {
          title: "New Age MBA (With International Immersion Programme & Global Certification)",
          slug: "new-age-mba",
          specializations: [
            { title: "Banking and Financial Services", slug: "new-age-mba-banking-financial-services" },
            { title: "Business Analytics", slug: "new-age-mba-business-analytics" },
          ],
        },
      ],
    },
    {
      key: "social-immersion",
      label: "Social Immersion Program",
      tab: "Social Immersion Program",
      items: [{ title: "Social Immersion Program", slug: "social-immersion-program" }],
    },
  ],

  // The "Courses Offered by ICSI / ICAI" fee tables and the "Beyond the classroom" (skills) section are not shown.
  showSkills: false,

  placements: ["Godrej", "Amazon", "TCS", "Flipkart", "L&T"],
});
