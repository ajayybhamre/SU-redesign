// Finds a programme and returns everything the programme page needs.
//
// This file holds NO page copy. Programme text lives only in the programme's own
// content file (schools/<SCHOOL>/data/programmeContent/<slug>.js). Whatever is not
// in that file is simply not shown.

import soetDepartments from "../SOET/data/departmentsData";
import { getSchool } from "./content";

import soetContent from "../SOET/data/programmeContent/index.js";
import socseContent from "../SOCSE/data/programmeContent/index.js";
import socmsContent from "../SOCMS/data/programmeContent/index.js";
import sosContent from "../SOS/data/programmeContent/index.js";
import sopsContent from "../SOPS/data/programmeContent/index.js";
import solContent from "../SOL/data/programmeContent/index.js";
import sodContent from "../SOD/data/programmeContent/index.js";

// Programme lists and school names come from the school content (./content/<code>.js);
// only the per-programme content files and SOET's departments are still looked up here.
// `departments` is optional (only SOET has a departments list today).
const contentBySlug = {
  "engineering-technology": soetContent,
  "computer-science": socseContent,
  management: socmsContent,
  science: sosContent,
  pharma: sopsContent,
  law: solContent,
  "fashion-beauty": sodContent,
};

function getSchoolEntry(schoolSlug) {
  const school = getSchool(schoolSlug);
  if (!school) return null;
  return {
    name: school.name,
    code: school.code,
    programs: school.programs,
    content: contentBySlug[schoolSlug],
    departments: schoolSlug === "engineering-technology" ? soetDepartments : undefined,
  };
}

const LEVEL_LABELS = { diploma: "Diploma", undergraduate: "Undergraduate", postgraduate: "Postgraduate", pgdacc: "PGDACC", research: "Research", certificate: "Certificate", "social-immersion": "Social Immersion" };
const levelLabel = (key) => LEVEL_LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);

// Looks through every level for a programme, or a specialisation of one, with this slug.
function findProgramme(programs, courseSlug) {
  for (const [levelKey, list] of Object.entries(programs)) {
    for (const program of list) {
      if (program.slug === courseSlug && !program.noPage) return { program, levelKey };

      const specialisation = program.specializations?.find((item) => item.slug === courseSlug);
      if (specialisation) return { program: specialisation, parent: program, levelKey };
    }
  }
  return null;
}

export function getProgramDetails(schoolSlug, courseSlug) {
  const school = getSchoolEntry(schoolSlug);
  if (!school) return null;

  const found = findProgramme(school.programs, courseSlug);
  if (!found) return null;

  const { program, parent, levelKey } = found;
  const departmentSlug = program.departmentSlug ?? parent?.departmentSlug;
  const department = school.departments?.find((item) => item.slug === departmentSlug);

  return {
    ...program,
    schoolSlug,
    schoolName: school.name,
    schoolCode: school.code,
    level: levelLabel(levelKey),
    parentTitle: parent?.title,
    departmentName: department?.name,
    departmentDescription: department?.description,
    // The programme's own content file, exactly as written. null when none exists yet.
    content: school.content?.[courseSlug] || null,
  };
}
