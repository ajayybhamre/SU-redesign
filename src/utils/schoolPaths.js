/*
  Single source of truth for School and Programme URLs.

  URLs follow the main site (sandipuniversity.edu.in) exactly, folder prefix
  included, only without the ".php" ending:

    school page : /engineering-technology/school-of-engineering-technology
    programme   : /engineering-technology/btech-mechanical-engineering

  Programme CONTENT files keep their own internal slug (schools/<SCHOOL>/data/
  programmeContent/<slug>.js). PROGRAMME_URL_SLUG only maps an internal slug to
  the slug used in the URL; programmes that the main site does not list keep
  their internal slug. To rename a URL, change it here only.
*/

export const SCHOOL_SLUGS = [
  "engineering-technology",
  "computer-science",
  "management",
  "science",
  "pharma",
  "law",
  "fashion-beauty",
];

/* School page slug (main-site page name without .php), per school folder. */
const SCHOOL_PAGE = {
  "engineering-technology": "school-of-engineering-technology",
  "computer-science": "school-of-computer-sciences-and-engineering",
  management: "school-of-commerce-and-management",
  science: "school-of-science",
  pharma: "school-of-pharmaceutical-science",
  law: "school-of-law",
  "fashion-beauty": "fashion-school",
};

/* internal slug -> URL slug (only where they differ) */
const PROGRAMME_URL_SLUG = {
  "engineering-technology": {
    "aerospace-engineering": "btech-aerospace-engineering",
    "civil-engineering": "btech-civil-engineering",
    "electrical-engineering": "btech-electrical-engineering",
    "mechanical-engineering": "btech-mechanical-engineering",
    "electronics-telecommunication": "btech-electronics-telecommunications-engineering",
    "aeronautical-engineering": "btech-aeronautical-engineering",
    biotechnology: "btech-biotechnology",
    "b-plan": "bachelor-of-planning",
    "mtech-transportation-engineering-planning": "mtech-transportation-engineering",
    "master-of-planning-town-country-planning": "mplan-town-and-country-planning",
  },
  "computer-science": {
    "computer-science-engineering": "btech-computer-science-engineering",
    "computer-science-engineering-cloud-technology-information-security": "btech-cloud-technology-and-information-security-esds",
    "computer-science-engineering-cyber-security-forensics": "btech-cyber-security-and-forensic-ibm",
    "computer-science-engineering-artificial-intelligence-machine-learning": "btech-ai-and-machine-learning",
    "computer-science-engineering-ai-data-science": "ai-data-science",
    "computer-science-engineering-full-stack-development-testing-ai-ml": "full-stack-developement",
    "computer-science-engineering-robotics-process-automation": "robotics-process-automation",
    "computer-science-engineering-cyber-forensic-information-security": "cyber-forensic-information-security",
    "computer-science-engineering-virtual-augmented-reality": "virtual-augmented-reality",
    "computer-science-ai-ml-vr": "bsc-ai-ml-vr-citis",
    bca: "bca-bachelor-of-computer-application",
    "mtech-cloud-technology-information-security": "mtech-cloud-technology-and-information-security",
    "mtech-full-stack-development-testing-ai-ml": "mtech-full-stack-development",
    "mtech-robotics-process-automation": "mtech-robotic-process-automation",
    mca: "mca-master-in-computer-application",
  },
  management: {
    "bba-international-accounting-finance-acca-uk": "bba-international-accounting",
  },
  science: {
    "bsc-chemistry": "bsc-in-chemistry",
    "bsc-computational-mathematics-data-science": "bsc-mathematics",
    "bsc-wine-technology": "wine-technology",
    "bsc-nanoscience-nanotechnology": "bsc-nanoscience-and-nanotechnology",
    "bsc-forensic-science-criminology": "bsc-forensic-science-and-criminology",
  },
  pharma: {
    "m-pharm-pharmaceutics": "mpharm-pharmaceutics",
    "m-pharm-pharmacology": "mpharm-pharmacology",
    "m-pharm-pharmaceutical-quality-assurance": "mpharm-pharmaceutical-quality-assurance",
    "m-pharm-industrial-pharmacy": "mpharm-industrial-pharmacy",
  },
  law: {
    "llm-constitutional-administrative-law": "llm-constitutional-law",
  },
  "fashion-beauty": {
    "bsc-fashion-apparel-design": "bsc-fashion-designing-course",
    "bsc-interior-design-decoration": "bsc-interior-designing-course",
    "bsc-beauty-cosmetology": "bsc-cosmetic-science-course",
    "bdes-fashion-lifestyle-design": "bdes-in-fashion-and-lifestyle-design",
    "bdes-space-interior-design": "bdes-in-space-and-interior-design",
    "bdes-communication-design": "bdes-in-communication-design",
    "bdes-product-design": "bdes-in-product-design",
    "bdes-immersive-media-game-design": "bdes-in-immersive-media-game-design",
    "msc-fashion-apparel-design": "fashion-and-apparel-designing-course",
    "msc-beauty-cosmetology": "msc-cosmetic-science-course",
  },
};

/* /engineering-technology/school-of-engineering-technology */
export function schoolPath(schoolSlug) {
  const page = SCHOOL_PAGE[schoolSlug];
  return page ? `/${schoolSlug}/${page}` : "/schools";
}

/* /engineering-technology/btech-mechanical-engineering */
export function programmePath(schoolSlug, programmeSlug) {
  const urlSlug = PROGRAMME_URL_SLUG[schoolSlug]?.[programmeSlug] ?? programmeSlug;
  return `/${schoolSlug}/${urlSlug}`;
}

/* URL slug -> internal slug (case-insensitive, like the main site). */
export function resolveProgrammeSlug(schoolSlug, urlSlug) {
  const wanted = String(urlSlug || "").toLowerCase();
  const map = PROGRAMME_URL_SLUG[schoolSlug] || {};
  const hit = Object.entries(map).find(([, url]) => url === wanted);
  return hit ? hit[0] : urlSlug;
}
