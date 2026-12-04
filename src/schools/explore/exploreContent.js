// Content of the "Explore <school>" page (…/<school>/commonpage), one object per school code.
// Sections show in the order below. A school without its own text yet shows every section
// with a "will be added soon" note, so the page structure is ready; fill a school by adding
// its sections to `bySchool` (any section left out keeps the note).
import soet from "./soet";
import socse from "./socse";
import socms from "./socms";
import sops from "./sops";
import sol from "./sol";
import sod from "./sod";

const SOON = "Content for this section will be added soon.";
const photoSlots = (alt, count) => Array.from({ length: count }, () => ({ alt }));

const skeleton = () => ({
  usps: { body: SOON },
  visionMission: { body: SOON },
  team: { body: SOON },
  vap: { body: SOON },
  awards: { body: SOON },
  achievements: { body: SOON },
  events: { body: SOON },
  gallery: { body: SOON, images: photoSlots("Departmental gallery photo", 6) },
  organogram: { body: SOON },
  calendar: { body: SOON, images: photoSlots("Calendar", 1) },
  magazine: { body: SOON, images: photoSlots("Magazine", 1) },
  faq: { body: SOON },
});

const bySchool = {
  SOET: soet,
};

// A school listed here shows exactly the sections of its own file, in that order, with no
// "will be added soon" placeholders for the others.
const exactBySchool = {
  SOCSE: socse,
  SOCMS: socms,
  SOPS: sops,
  SOL: sol,
  SOD: sod,
};

export function getExploreContent(code) {
  if (exactBySchool[code]) return exactBySchool[code];
  return { ...skeleton(), ...(bySchool[code] || {}) };
}
