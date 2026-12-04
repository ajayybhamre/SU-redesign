// URLs of the Admissions pages. They follow the main website (sandipuniversity.edu.in) without ".php",
// e.g. /eligibility, /fees-structure, /international/online-transfer.
// The FAQ (/faq) and the brochure (/brochure-download) are single pages shared by National and International.
export const NATIONAL_PATHS = {
  "apply-online": "/admission-procedure",
  "programs-offered": "/program-offered",
  "rules-regulations": "/rules-regulation",
  scholarships: "/scholarship",
  eligibility: "/eligibility",
  "document-list": "/document-list",
  "fee-structure": "/fees-structure",
  faqs: "/faq",
  brochure: "/brochure-download",
  "refund-policy": "/fee-refund-policy",
};

export const INTERNATIONAL_PATHS = {
  overview: "/international/international-school",
  "admission-procedure": "/international/admission-procedure",
  mous: "/international-affairs-cell/mous",
  "programs-offered": "/international/program-offered",
  "online-transfer": "/international/online-transfer",
  "foundation-program": "/international/foundation-program",
  "how-to-reach": "/international/how-to-reach",
  brochure: NATIONAL_PATHS.brochure,
};

export const NATIONAL_BASE = NATIONAL_PATHS["apply-online"];
export const INTERNATIONAL_BASE = INTERNATIONAL_PATHS.overview;

export const nationalPath = (id) => NATIONAL_PATHS[id];
export const internationalPath = (id) => INTERNATIONAL_PATHS[id];
