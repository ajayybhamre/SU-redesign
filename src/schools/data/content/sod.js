// School of Design. Page text lives in ./raw/sod.json.
import raw from "./raw/sod.json";
import { buildSchool } from "./build";
import bannerImage from "../../../assets/images/slider2.webp";
import heroImage from "../../../assets/images/home/schools/SOD.jpg";

export default buildSchool(raw, {
  code: "SOD",
  slug: "fashion-beauty",
  heroImage,
  banner: { image: bannerImage, badge: "SOD", title: "School of Design" },

  groups: [
    {
      key: "undergraduate",
      label: "Undergraduate Programs",
      tab: "Undergraduate",
      items: [
        { title: "B.Sc (Bachelor of Science) in Fashion & Apparel Design", slug: "bsc-fashion-apparel-design" },
        { title: "B.Sc (Bachelor of Science) in Interior Design & Decoration", slug: "bsc-interior-design-decoration" },
        { title: "B.Sc (Bachelor of Science) in Cosmetic Science and Cosmetology", slug: "bsc-beauty-cosmetology" },
        { title: "B.Des (Bachelor of Design) in Fashion & Lifestyle Design", slug: "bdes-fashion-lifestyle-design" },
        { title: "B.Des (Bachelor of Design) in Space & Interior Design", slug: "bdes-space-interior-design" },
        { title: "B.Des (Bachelor of Design) in Communication Design", slug: "bdes-communication-design" },
        { title: "B.Des (Bachelor of Design) in Product Design", slug: "bdes-product-design" },
        { title: "B.Des (Bachelor of Design) Immersive Media and Game Design", slug: "bdes-immersive-media-game-design" },
      ],
    },
    {
      key: "postgraduate",
      label: "Postgraduate Programs",
      tab: "Postgraduate",
      items: [
        { title: "M.Sc (Master of Science) in Fashion & Apparel Design", slug: "msc-fashion-apparel-design" },
        { title: "M.Sc (Master of Science) in Cosmetic Science and Cosmetology", slug: "msc-beauty-cosmetology" },
      ],
    },
  ],

  // These six are how the page's logo files are named; check them against the real company names.
  placements: ["AIDAT", "Globus", "Harsh", "Josh", "Tommy", "Tubelight"],
});
