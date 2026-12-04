// Faculty of the School of Engineering & Technology, shown as ID cards on the school page.
//
// Each member:
//   name, designation       required
//   department              used for the filter chips (keep spellings identical)
//   qualification           e.g. "Ph.D. (Structural Engineering)"
//   experience              e.g. "18+ years"
//   specialisation          one short line
//   email                   optional
//   photo                   optional: an imported image; without it the card shows initials
//
// Order here = order on the page. Replace the sample entries with the real list.

import deanImage from "../../../assets/images/Dean_SOET.jpg";

const soetFaculty = [
  {
    name: "Dr. Prakash G. Burade",
    designation: "Dean - Engineering",
    department: "Dean's Office",
    photo: deanImage,
  },

  // ---- sample entries: replace with real faculty ----
  {
    name: "Faculty Name",
    designation: "Professor & Head",
    department: "Civil Engineering",
    qualification: "Ph.D. (Subject)",
    experience: "15+ years",
    specialisation: "Area of specialisation",
    email: "name@sandipuniversity.edu.in",
  },
  {
    name: "Faculty Name",
    designation: "Associate Professor",
    department: "Mechanical Engineering",
    qualification: "Ph.D. (Subject)",
    experience: "10+ years",
    specialisation: "Area of specialisation",
  },
  {
    name: "Faculty Name",
    designation: "Assistant Professor",
    department: "Electrical Engineering",
    qualification: "M.Tech. (Subject)",
    experience: "6+ years",
    specialisation: "Area of specialisation",
  },
];

export default soetFaculty;