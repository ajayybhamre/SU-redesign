// National Admissions: the 10 sections, in the order of the live site's "National Admission Menu".
// SOURCE: fee structure, eligibility, FAQ questions, refund policy and rules come word-for-word from the Word file (./word.js).
// Apply Online, Programs Offered, Scholarships and Document List are not in the Word file, so they still follow sandipuniversity.edu.in.
import { Award, BadgeCheck, BookOpen, Download, FileEdit, FileText, HelpCircle, IndianRupee, RotateCcw, Scale } from "lucide-react";
import { ADMISSION_YEAR } from "../../../utils/siteConfig";
import { APPLY_URL, SOON, faqSection } from "./shared";
import { FEE_TITLE, eligibilityBySchool, feeNotes, feeTable, phdNote, phdNotes, phdTable, refundIntro, refundNotes, refundTable, rulesGroups, rulesIntro } from "./word";

// Schools shown as photo cards in Programs Offered (used by both admissions pages).
export const PROGRAM_SCHOOLS = [
  { slug: "engineering-technology" },
  { slug: "computer-science" },
  { slug: "management" },
  { slug: "science" },
  { slug: "pharma" },
  { slug: "law" },
  { slug: "fashion-beauty" },
];

const AY = `A.Y. ${ADMISSION_YEAR}`;

export default {
  "apply-online": {
    type: "admission",
    title: "Apply Online",
    icon: FileEdit,
    heading: "Admission Steps (How To Apply)",
    body: "Submit the application form online. You must also upload soft copies of your required mark sheets and a recent colour passport-size photograph.",
    steps: [
      { title: "Visit the Online Admission Portal", description: "Go to admission.sandipuniversity.edu.in." },
      { title: "Fill in the Online Registration Form" },
      { title: "Select a course" },
      { title: "Upload your educational documents" },
      { title: "Pay online" },
    ],
    actions: [{ label: `Admissions ${ADMISSION_YEAR}`, url: APPLY_URL }],
  },

  "programs-offered": {
    type: "admission",
    title: "Programs Offered",
    icon: BookOpen,
    heading: "Programs Offered",
    body: "Sandip University offers undergraduate and postgraduate programmes across its schools. Open a school to see its programmes.",
    schoolCards: PROGRAM_SCHOOLS,
  },

  "rules-regulations": {
    type: "admission",
    title: "Rules & Regulations",
    icon: Scale,
    heading: "Rules & Regulations",
    body: rulesIntro,
    groups: rulesGroups,
  },

  scholarships: {
    type: "admission",
    title: "Scholarship Details",
    icon: Award,
    heading: "Scholarship Details",
    body: "Scholarships are a waiver of the tuition fee. They are given on merit, for sports, and under other schemes.",
    tables: [
      {
        heading: "1. Merit Scholarships: Maharashtra State, entry criteria",
        columns: ["Scholarship", "Qualifying score (HSC, MHT CET or IIT-JEE, plus SUJEE)", "Tuition waiver"],
        compact: true,
        rows: [
          ["Merit I", "90% and above", "100%"],
          ["Merit II", "85% to 89.99%", "75%"],
          ["Merit III", "75% to 84.99%", "50%"],
        ],
      },
      {
        heading: "Merit Scholarships: continuation in graduate programmes (CGPA)",
        columns: ["Scholarship", "CGPA", "Tuition waiver"],
        compact: true,
        rows: [
          ["Merit I", "9.0 and above", "100%"],
          ["Merit II", "8.5 to 8.9", "75%"],
          ["Merit III", "7.5 to 8.4", "50%"],
        ],
        conditions: {
          heading: "Conditions: Merit Scholarships",
          items: [
            "Only students selected in the first year continue in later years.",
            "Each later year's score must fall in the same slab as the original award.",
            "Awards are capped at 15% of programme intake and go to students on a first-come, first-served basis.",
            "Continuation requires at least 75% attendance in each semester.",
          ],
        },
      },
      {
        heading: "2. Sports Scholarships",
        columns: ["Level", "Achievement", "Tuition waiver"],
        compact: true,
        rows: [
          ["International", "Medal (gold, silver, bronze) or first, second or third place", "100%"],
          ["International", "Participation", "80%"],
          ["National / AIU / IUT", "Medal or first, second or third place", "50%"],
          ["State", "Medal or first, second or third place", "15%"],
        ],
        conditions: {
          heading: "Conditions: Sports Scholarships",
          items: [
            "The waiver covers only the one academic year in which the achievement occurred.",
            "Awards are capped at 2% of intake, first come first served.",
            "Eligibility is based on certificates from the last academic year, submitted with copies of certificates or medals.",
            "Continuation requires at least 75% attendance.",
          ],
        },
      },
      {
        heading: "3. Other Scholarship Schemes (for the entire course duration)",
        columns: ["Category", "Tuition waiver"],
        compact: true,
        rows: [
          ["Children and grandchildren of freedom fighters", "10%"],
          ["Students transferring from Sandip Foundation colleges / institutes to Sandip University (limited seats, first come first served)", "10%"],
          ["Children of armed, para-military or police personnel", "15%"],
          ["Children or spouses of Sandip Group employees", "25%"],
        ],
        conditions: {
          heading: "Conditions: Other Scholarship Schemes",
          items: [
            "These apply to all first-year students in UG courses and to all programmes.",
            "Awards continue in later years according to the slab and academic score of that year.",
            "The award is withdrawn if attendance falls below 75%.",
            "Merit awards within this section are capped at 15% of programme intake.",
          ],
        },
      },
    ],
  },

  eligibility: {
    type: "admission",
    title: "Eligibility Criteria",
    icon: BadgeCheck,
    heading: `Eligibility Criteria (${AY})`,
    body: "Select a school to see the eligibility of its programmes.",
    schoolAccordion: eligibilityBySchool,
  },

  "document-list": {
    type: "admission",
    title: "Document List",
    icon: FileText,
    heading: "Documents Required for Admission",
    items: [
      "Cast certificate with attested photo (if a scholarship is offered)",
      "Photocopy of CET scorecard (if applicable)",
      "Qualifying examination marksheet: original plus attested photocopy",
      "Educational gap affidavit (if applicable)",
      "Passing / degree certificate: original plus attested photocopy",
      "Photocopy of Aadhaar card",
      "Transfer certificate (original)",
      "Recent passport-size photos (4)",
      "Age, nationality or domicile certificate: attested photocopy",
      "Equivalence certificate (if applicable)",
      "Photocopy of gazette notification for change in name (if applicable)",
      "Jammu & Kashmir migrant certificate (if applicable)",
      "Certificate for differently abled students (if applicable)",
      "Dependent of defence personnel certificate (if applicable)",
    ],
    groups: [
      {
        heading: "Notes",
        items: [
          "Except the Transfer and Migration Certificate, all original documents will be returned after verification / eligibility.",
          "NRI and foreign students must provide documents according to the norms of statutory bodies such as UGC, AICTE, BCI and PCI.",
        ],
      },
    ],
  },

  "fee-structure": {
    type: "admission",
    title: "Fee Structure",
    icon: IndianRupee,
    heading: `Fee Structure ${AY}`,
    tables: [
      {
        heading: FEE_TITLE,
        columns: feeTable.columns,
        wide: true,
        rows: feeTable.rows,
        notesHeading: "Note:",
        notes: feeNotes,
      },
      {
        heading: phdTable.heading,
        columns: phdTable.columns,
        wide: true,
        rows: phdTable.rows,
        notesHeading: phdNote,
        notes: phdNotes,
      },
    ],
  },

  faqs: { ...faqSection, title: "Admission FAQs", icon: HelpCircle },

  brochure: { type: "admission", title: "Download E-Brochure", icon: Download, heading: "Download E-Brochure", body: SOON },

  "refund-policy": {
    type: "admission",
    title: "Refund Policy",
    icon: RotateCcw,
    heading: "Fee Refund Policy",
    body: refundIntro,
    table: { columns: refundTable.columns, rows: refundTable.rows, compact: true },
    notes: refundNotes,
  },
};
