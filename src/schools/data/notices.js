// Notices shown on each school page, keyed by school slug.
// Images live in src/assets/images/notices/ and are imported so the bundler
// gives each one a working URL.
import slider2 from "../../assets/images/notices/slider2.webp";

export const NOTICES = {
  "engineering-technology": [
    {
      title: "Notice",
      text: "A new B.Tech. branch for students interested in systems.",
      image: slider2,
      tag: "New",
      link: "/engineering-technology/btech-electronics-telecommunications-engineering",
      linkLabel: "View programme",
    },
    {
      title: "Admissions open",
      text: "Apply online at admission.sandipuniversity.edu.in. .",
      image: slider2,
      tag: "Open now",
      link: "https://admission.sandipuniversity.edu.in",
      linkLabel: "Apply now",
    },
  ],
   management: [
    {
      title: "Your first SOCMS notice title",
      text: "One or two lines about it.",
      image: slider2,
      tag: "New",
      link: "/management/bba-international-accounting",
      linkLabel: "View programme",
    },
    {
      title: "Admissions open",
      text: "Apply online at admission.sandipuniversity.edu.in.",
      image: slider2,
      tag: "Open now",
      link: "https://admission.sandipuniversity.edu.in",
      linkLabel: "Apply now",
    },
  ],
};