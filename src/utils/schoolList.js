/* ------------------------------------------------------------------
   schoolList.js — the ONE master list of the university's schools.

   The footer, the home-page school cards, the "browse by stream" chips and the
   "Seven schools" heading all read from this list, so they can never disagree.
   To add, remove or rename a school, change it here only.

   code   short code, also the key used for the home-page card photo
   name   full name (shown as "School of <name>")
   short  short label (footer and stream chips)
   path   the school's page
------------------------------------------------------------------- */
const schoolList = [
  { code: "SOET", name: "Engineering & Technology", short: "Engineering", path: "/schools/engineering-technology" },
  { code: "SOCSE", name: "Computer Science & Engineering", short: "Computer Science", path: "/schools/computer-science" },
  { code: "SOCMS", name: "Management", short: "Management", path: "/schools/management" },
  { code: "SOS", name: "Science", short: "Science", path: "/schools/science" },
  { code: "SOPS", name: "Pharmaceutical Sciences", short: "Pharmacy", path: "/schools/pharma" },
  { code: "SOL", name: "Law", short: "Law", path: "/schools/law" },
  { code: "SOD", name: "Fashion & Beauty", short: "Design", path: "/schools/fashion-beauty" },
];

export default schoolList;

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

/* "Seven" — the school count as a word, for headings. */
export const schoolCountWord = NUMBER_WORDS[schoolList.length] ?? String(schoolList.length);
