/*
  Single source of truth for the URLs of About, Placements, Research,
  Campus Life and Exams.

  URLs follow the main site (sandipuniversity.edu.in) exactly, folder
  prefixes included (/research/ipr-patents, /placements/placement-policy,
  /sunclub/sun-home ...), only without the ".php" ending.
  The redesign merged several main-site sub-pages into one tab; the first
  path of a tab is its main link and the rest are aliases to the same tab.

  Each entry: path (URL), tab (tab id inside the page component).
  To change a URL, edit it here only; menu, footer, routes and redirects follow.
*/

export const SECTION_BASE = {
  about: "/aboutus",
  placements: "/placements/placements",
  research: "/research",
  campusLife: "/photo-gallery",
  exams: "/notice",
};

/* The FIRST path of a tab is its main link (menu, footer, redirects).
   The other paths are the main-site URLs of the sub-pages that the
   redesign merged into that tab; they open the same tab. */
export const SECTION_ROUTES = {
  about: [
    { path: "/aboutus", tab: "about-us" },
    { path: "/vision-mission", tab: "vision-mission" },
    { path: "/president-rule", tab: "leadership" },
    { path: "/chairman-word", tab: "leadership" },
    { path: "/vc-word", tab: "leadership" },
    { path: "/our-institute", tab: "group-institute" },
    { path: "/gob", tab: "governance" },
    { path: "/bom", tab: "governance" },
    { path: "/officers-of-the-university", tab: "governance" },
    { path: "/approvals", tab: "approvals" },
    { path: "/mou", tab: "approvals" },
    { path: "/membership", tab: "approvals" },
  ],
  placements: [
    { path: "/placements/placements", tab: "overview" },
    { path: "/placements", tab: "overview" },
    { path: "/placements/placement-record", tab: "stats-records" },
    { path: "/placements/place-student", tab: "stats-records" },
    { path: "/placements/associated-recruiters", tab: "stats-records" },
    { path: "/placements/employment-enhancement-program", tab: "training-employability" },
    { path: "/placements/corporate-tie-ups", tab: "training-employability" },
    { path: "/placements/campus-corporate", tab: "training-employability" },
    { path: "/placements/career-development", tab: "career-dev-cell" },
    { path: "/placements/campus-pride-program", tab: "campus-pride" },
    { path: "/placements/placement-policy", tab: "process-guidelines" },
    { path: "/placements/faqs", tab: "process-guidelines" },
    { path: "/placements/testimonials-stud", tab: "success-stories" },
    { path: "/placements/placement-gallery", tab: "success-stories" },
    { path: "/placements/events", tab: "success-stories" },
    { path: "/placements/placement-cell", tab: "placement-cell" },
  ],
  research: [
    { path: "/research", tab: "overview" },
    { path: "/research/objectives", tab: "overview" },
    { path: "/research/commitee", tab: "governance" },
    { path: "/research/code-of-ethics-in-research", tab: "governance" },
    { path: "/research/faculty-research-publications-five-years", tab: "faculty-output" },
    { path: "/research/books-book-chapters", tab: "books" },
    { path: "/research/funded-sponsored-research", tab: "funding" },
    { path: "/research/industry-collaborations-mou-signed", tab: "funding" },
    { path: "/research/ipr-patents", tab: "ipr" },
    { path: "/research/coe", tab: "centre-of-excellence" },
    { path: "/research/research-infrastructure", tab: "cic" },
    { path: "/research/awards", tab: "awards" },
    { path: "/research/research-policy", tab: "policies" },
  ],
  campusLife: [
    { path: "/photo-gallery", tab: "gallery-media" },
    { path: "/events-gallery", tab: "gallery-media" },
    { path: "/media-coverage", tab: "gallery-media" },
    { path: "/sunclub/sun-home", tab: "sun-clubs" },
    { path: "/professional-body", tab: "sun-clubs" },
    { path: "/student_walefare", tab: "student-welfare" },
    { path: "/achievements/achievements", tab: "achievement" },
    { path: "/sports/index", tab: "sports" },
  ],
  exams: [
    { path: "/notice", tab: "notices" },
    { path: "/result/results", tab: "results" },
    { path: "/time-table", tab: "timetables" },
    { path: "/how-to-apply/how-to-apply", tab: "how-to-apply" },
  ],
};

/* Old entry paths of the redesign. They still work: with ?tab= they redirect
   to the tab's URL, without it they open the first tab. */
export const LEGACY_BASE = {
  about: "/about",
  placements: "/placement",
  research: "/research",
  campusLife: "/campus-life",
  exams: "/exams",
};

export function tabPath(section, tab) {
  const hit = SECTION_ROUTES[section].find((r) => r.tab === tab);
  if (hit) return hit.path;
  return `${LEGACY_BASE[section]}?tab=${tab}`;
}

export function hasMainPath(section, tab) {
  return SECTION_ROUTES[section].some((r) => r.tab === tab);
}

/* Exam result lookup pages (one per result) and the transcript form. */
export const RESULTS_BASE = "/result";
export const TRANSCRIPT_PATH = "/how-to-apply/transcript-application";

/* Ph.D. is part of Research on the main site: /research/phd */
export const PHD_PATH = "/research/phd";
