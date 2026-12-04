// Cards on /schools. Everything here is read from the school content
// (./content/<code>.js), so the landing page can never disagree with a school's own page.
import { BookOpen, Briefcase, FlaskConical, GraduationCap, Palette, Pill, Scale } from "lucide-react";
import { schools } from "./content";
import { countProgrammes } from "./content/build";

const ICONS = {
  SOET: GraduationCap,
  SOCSE: BookOpen,
  SOCMS: Briefcase,
  SOS: FlaskConical,
  SOPS: Pill,
  SOL: Scale,
  SOD: Palette,
};

const LEVEL_LABELS = { diploma: "Diploma", undergraduate: "Undergraduate", postgraduate: "Postgraduate", pgdacc: "PGDACC" };

const schoolsData = schools.map((school) => ({
  id: school.slug,
  code: school.code,
  name: school.name,
  slug: school.slug,
  description: school.metaDescription,
  icon: ICONS[school.code],
  image: school.heroImage,
  programsCount: countProgrammes(school),
  levels: school.groups.map((group) => LEVEL_LABELS[group.key]).filter(Boolean),
}));

export default schoolsData;
