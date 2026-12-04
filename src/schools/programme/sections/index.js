// Section registry.
//
// A programme content file (e.g. SOET/data/programmeContent/aerospace-engineering.js)
// is an object whose keys are sections:
//
//   export default {
//     overview: { body: "...", items: [...] },
//     syllabus: { body: "...", links: [...] },
//     ...
//   };
//
// * Only the keys present in the file are shown, in the order they appear in the file.
// * A key that matches an entry below uses that component, title and icon.
// * Any other key uses GenericSection, so a school can add its own sections
//   (clinical training, moot court, portfolio...) without touching any code:
//       clinicalTraining: { title: "Clinical Training", body: "...", items: [...] }
// * `type` lets a custom key reuse a registered component:
//       fees2: { type: "fees", title: "Scholarships", ... }
// * `title` and `icon` on a section override the defaults for that programme only.
//
// To swap a component for one whole school, use schoolProfiles.js.

import { Award, BookOpen, Building2, Newspaper, BookOpenText, BriefcaseBusiness, CalendarDays, CalendarRange, CircleDollarSign, CircleHelp, Eye, FileText, FlaskConical, Images, Info, Landmark, ListTree, Medal, Microscope, Network, Sparkles, Target, Trophy, Users } from "lucide-react";

import AchievementSection from "./AchievementSection";
import AdvisorySection from "./AdvisorySection";
import EventGallerySection from "./EventGallerySection";
import ShowcaseSection from "./ShowcaseSection";
import BoardSection from "./BoardSection";
import CareerSection from "./CareerSection";
import FaqSection from "./FaqSection";
import FeesSection from "./FeesSection";
import EventReportsSection from "./EventReportsSection";
import GenericSection from "./GenericSection";
import InfrastructureSection from "./InfrastructureSection";
import LabsSection from "./LabsSection";
import OutcomesSection from "./OutcomesSection";
import OverviewSection from "./OverviewSection";
import SyllabusSection from "./SyllabusSection";

export const sectionRegistry = {
  overview: { title: "Overview", icon: Info, Component: OverviewSection },
  courseStructure: { title: "Course Structure", icon: ListTree, Component: SyllabusSection },
  syllabus: { title: "Syllabus", icon: BookOpen, Component: SyllabusSection },
  outcomes: { title: "PEO, PO, PSO, CO", icon: Target, Component: OutcomesSection },
  fees: { title: "Fees", icon: CircleDollarSign, Component: FeesSection },
  labs: { title: "Labs / Lab Facility", icon: FlaskConical, Component: LabsSection },
  achievement: { title: "Achievement", icon: Trophy, Component: AchievementSection },
  career: { title: "Career", icon: BriefcaseBusiness, Component: CareerSection },
  research: { title: "Research", icon: Microscope, Component: GenericSection },
  board: { title: "Board of Studies", icon: Landmark, Component: BoardSection },
  faq: { title: "FAQ", icon: CircleHelp, Component: FaqSection },
  // Sections of the "Explore <school>" page (see schools/explore).
  usps: { title: "USP's", icon: Sparkles, Component: GenericSection },
  visionMission: { title: "Vision & Mission", icon: Eye, Component: GenericSection },
  team: { title: "Our Team", icon: Users, Component: GenericSection },
  vap: { title: "VAP / Certifications", icon: Award, Component: GenericSection },
  awards: { title: "Awards", icon: Medal, Component: GenericSection },
  achievements: { title: "Achievements", icon: Trophy, Component: AchievementSection },
  events: { title: "Departmental Events", icon: CalendarDays, Component: GenericSection },
  eventReports: { title: "Departmental Events", icon: CalendarDays, Component: EventReportsSection },
  infrastructure: { title: "Infrastructure", icon: Building2, Component: InfrastructureSection },
  placement: { title: "Placement", icon: BriefcaseBusiness, Component: GenericSection },
  newsletters: { title: "Newsletters", icon: Newspaper, Component: GenericSection },
  gallery: { title: "Departmental Gallery", icon: Images, Component: GenericSection },
  organogram: { title: "Organogram", icon: Network, Component: GenericSection },
  calendar: { title: "Calendar", icon: CalendarRange, Component: GenericSection },
  centreOfExcellence: { title: "Centre of Excellence", icon: Landmark, Component: GenericSection },
  magazine: { title: "Magazine", icon: BookOpenText, Component: GenericSection },
  eventGallery: { title: "Departmental Events", icon: CalendarDays, Component: EventGallerySection },
  showcase: { title: "Achievements", icon: Trophy, Component: ShowcaseSection },
  advisory: { title: "Advisory Board", icon: Users, Component: AdvisorySection },
  voices: { title: "Students' Voice", icon: Sparkles, Component: GenericSection },
  generic: { title: "", icon: FileText, Component: GenericSection },
};

// Keys in a content file that are not sections.
const NON_SECTION_KEYS = new Set(["hero"]);
// Fields that describe a section but are not content.
const META_FIELDS = new Set(["type", "title", "icon", "heading"]);

const humanize = (key) =>
  key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/^./, (char) => char.toUpperCase());

const hasContent = (data) => Object.keys(data).some((field) => !META_FIELDS.has(field));

/**
 * Turns a programme content file into the list the page renders.
 * Returns [{ id, title, icon, Component, data }] — one entry per section that has content.
 */
export function buildSections(content, profile = {}) {
  if (!content) return [];

  return Object.entries(content)
    .filter(([key, data]) => !NON_SECTION_KEYS.has(key) && data && typeof data === "object" && hasContent(data))
    .map(([key, data]) => {
      const type = data.type || key;
      const base = sectionRegistry[type] || sectionRegistry.generic;
      const entry = { ...base, ...(profile.sections?.[type] || {}) };

      return {
        id: key,
        title: data.title || entry.title || humanize(key),
        icon: data.icon || entry.icon,
        Component: entry.Component,
        data,
      };
    });
}
