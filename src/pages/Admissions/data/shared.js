// Content used by both Admissions pages.

import { faqCategories } from "./word";

export const SOON = "Content for this section will be added soon.";

export const HELPLINE = { label: "1800-212-2714", url: "tel:18002122714" };
export const EMAIL = { label: "info@sandipuniversity.edu.in", url: "mailto:info@sandipuniversity.edu.in" };
export const APPLY_URL = "https://admission.sandipuniversity.edu.in/";

// "Admission FAQs": sidebar of categories, questions from the Word file (answers still to come).
export const faqSection = {
  type: "admission",
  heading: "Admission FAQs",
  faqCategories,
};

// Brochure is intentionally blank for now.
export const brochureSection = {
  type: "admission",
  heading: "Download E-Brochure",
  body: SOON,
};
