// Fee structure for the School of Engineering & Technology.
// Copied from the university fee table. Amounts are in rupees, per year.
// tuition + other = total for one year; the page adds them up itself.
//
// eligibility: key into the group's `eligibility` list. Each entry is a list of
// options; the page shows them with "OR" between them.

const DEGREE_50 = "At least 50% marks (45% for reserved category) in the qualifying examination.";

const soetFees = {
  // Shown under the fee cards. Edit when the fee structure changes.
  note: "Fees as per the current university fee structure and subject to change. Please confirm with the admissions office before paying.",

  groups: [
    {
      key: "ug",
      tab: "Undergraduate",
      label: "B.Tech & B.Plan",
      years: 4,
      semesters: 8,
      eligibility: {
        btech: [
          "Passed 10+2 with Physics / Mathematics / Chemistry / Computer Science / Electronics / Information Technology / Biology / Informatics Practices / Biotechnology / Technical Vocational subject / Agriculture / Engineering Graphics / Business Studies / Entrepreneurship (as per table 8.4), with at least 45% marks (40% for reserved category) in these subjects taken together.",
          "Passed a minimum 3-year Diploma with at least 45% marks (40% for reserved category), subject to vacancies in the First Year once lateral-entry vacancies are exhausted. Bridge courses (Mathematics, Physics, Engineering Drawing, etc.) are offered.",
        ],
        biotech: [
          "Passed 12th PCM / PCB from a recognised Board: 10+2 with Physics / Mathematics / Chemistry / Computer Science / Electronics / Information Technology / Biology / Informatics Practices / Biotechnology / Technical Vocational subject.",
        ],
        bplan: [
          "Passed 10+2 from a recognised board with Mathematics as a compulsory subject (other subjects as per table 8.4), with at least 45% marks (40% for reserved category).",
          "Passed the D.Voc stream in the same or an allied sector.",
        ],
      },
      programmes: [
        { name: "B.Tech (Aerospace Engineering)", tuition: 130000, other: 10000, eligibility: "btech" },
        { name: "B.Tech (Civil Engineering)", tuition: 80000, other: 10000, eligibility: "btech" },
        { name: "B.Tech (Electrical Engineering)", tuition: 80000, other: 10000, eligibility: "btech" },
        { name: "B.Tech (Electronics & Telecommunication)", tuition: 100000, other: 10000, eligibility: "btech" },
        { name: "B.Tech (Mechanical Engineering)", tuition: 90000, other: 10000, eligibility: "btech" },
        { name: "B.Tech (Aeronautical Engineering)", tuition: 130000, other: 10000, eligibility: "btech" },
        { name: "B.Tech (Biotechnology)", tuition: 120000, other: 10000, eligibility: "biotech" },
        { name: "B.Plan", tuition: 90000, other: 10000, eligibility: "bplan" },
      ],
    },
    {
      key: "lateral",
      tab: "Lateral Entry",
      label: "B.Tech – Direct Second Year",
      years: 3,
      semesters: 6,
      eligibility: {
        lateral: [
          "Passed a minimum three-year / two-year (lateral entry) Diploma in any branch of Engineering and Technology with at least 45% marks (40% for reserved category).",
          "Passed a B.Sc degree from a UGC-recognised university with at least 45% marks (40% for reserved category), and passed 10+2 with Mathematics as a subject.",
          "Passed the D.Voc stream in the same or an allied sector. Bridge courses (Mathematics, Physics, Engineering Drawing, etc.) are offered (refer table 1.10 of Appendix-1).",
        ],
      },
      programmes: [
        { name: "B.Tech (Civil Engineering)", tuition: 80000, other: 10000, eligibility: "lateral" },
        { name: "B.Tech (Electronics & Telecommunication)", tuition: 100000, other: 10000, eligibility: "lateral" },
        { name: "B.Tech (Electrical Engineering)", tuition: 80000, other: 10000, eligibility: "lateral" },
        { name: "B.Tech (Aerospace Engineering)", tuition: 130000, other: 10000, eligibility: "lateral" },
        { name: "B.Tech (Mechanical Engineering)", tuition: 90000, other: 10000, eligibility: "lateral" },
      ],
    },
    {
      key: "pg",
      tab: "Postgraduate",
      label: "M.Tech & M.Plan",
      years: 2,
      semesters: 4,
      eligibility: {
        general: ["Passed a Bachelor's Degree or equivalent in the relevant field.", DEGREE_50],
        environmental: [
          "Passed a Bachelor's Degree or equivalent in Civil / Chemical / Environmental / Mechanical Engineering, Architecture or Biotechnology, or an M.Sc in Environmental Science / Environmental Chemistry / Environmental Biology, with at least 50% marks (45% for reserved category).",
        ],
        valuation: ["Passed B.E / B.Tech Civil or B.Arch with at least 50% marks (45% for reserved category)."],
        mplan: [
          "Passed B.Arch, B.Tech / BE in Civil, (Geography / Sociology / Economics), B.Planning or equivalent with at least 50% aggregate marks (45% for reserved category).",
        ],
        ev: [
          "Passed a Bachelor's Degree or equivalent in Automotive, Electrical, Electrical & Electronics, Mechanical, Electronics & Telecommunication, Electronics & Communication, Instrumentation or Electronics, with at least 50% marks (45% for reserved category).",
        ],
      },
      programmes: [
        { name: "M.Tech Civil – Construction Management", tuition: 90000, other: 10000, eligibility: "general" },
        { name: "M.Tech Civil – Structural Engineering", tuition: 100000, other: 10000, eligibility: "general" },
        { name: "M.Tech Civil – Transportation Engineering & Planning", tuition: 100000, other: 10000, eligibility: "general" },
        { name: "M.Tech Electrical – Power System", tuition: 70000, other: 10000, eligibility: "general" },
        { name: "M.Tech in Design Engineering", tuition: 70000, other: 10000, eligibility: "general" },
        { name: "M.Tech Mechanical Engineering", tuition: 75000, other: 10000, eligibility: "general" },
        { name: "M.Tech in Environmental Engineering", tuition: 80000, other: 10000, eligibility: "environmental" },
        { name: "M.Tech Valuation – (Civil) Land & Building", tuition: 80000, other: 10000, eligibility: "valuation" },
        { name: "Master of Planning (Town and Country Planning)", tuition: 130000, other: 10000, eligibility: "mplan" },
        { name: "M.Tech Electrical Vehicles", tuition: 70000, other: 10000, eligibility: "ev" },
      ],
    },
  ],
};

export default soetFees;