import IQACResponsiveTable from "../components/IQACResponsiveTable";

const iqacMembers2024To2027 = [
  {
    srNo: "1",
    composition: "Chairperson — Head of the Institution",
    members: ["Prof. (Dr.) Pawan Bhaladhare (Vice Chancellor)"],
  },
  {
    srNo: "2",
    composition: "Administrative Officer",
    members: [
      "Dr. Vijay M. Birari — Controller of Examination",
      "Mr. Darshan Ahire — Director, Student Welfare",
      "Mr. Mihir Kumar Jha — Administrative Officer",
    ],
  },
  {
    srNo: "3",
    composition: "Teacher’s Representatives",
    members: [
      "Dr. V.P. Sonaje — School of Computer Science & Engineering",
      "Dr. Paresh Rege — Director of Sports",
      "Dr. Sachin Mulay — Associate Dean Ph.D.",
      "Dr. Nisar Reshi — Associate Dean, SOS",
      "Dr. Rani Sarode — Associate Professor, SOCSE",
    ],
  },
  {
    srNo: "4",
    composition: "Management Representative",
    members: ["Prof. P. A. Karole"],
  },
  {
    srNo: "5",
    composition: "Student Representative",
    members: ["Mr. Santosh Saw", "Mr. Shubham Sarode", "Lekhya Thota"],
  },
  {
    srNo: "6",
    composition: "Alumni Representative",
    members: [
      "Mr. Vaibhav Bhamre",
      "Mr. Yuvraj Pagare",
      "Mr. Piyush Katkar (Alumni)",
    ],
  },
  {
    srNo: "7",
    composition: "Social Representative-1 — Academia",
    members: ["Ms. Ashwini Suryavanshi"],
  },
  {
    srNo: "8",
    composition: "Social Representative-2 — Industry",
    members: ["Mr. Govind Jha"],
  },
  {
    srNo: "9",
    composition: "Social Representative-3 — Social Activist",
    members: ["Mr. Harshal Bele"],
  },
  {
    srNo: "10",
    composition: "IQAC Coordinator",
    members: ["Dr. Vijay Birari"],
  },
];

const columns = [
  { key: "srNo", label: "Sr. No." },
  { key: "composition", label: "Composition of IQAC" },
  { key: "members", label: "Members Name" },
];

export default function IQACMembersPage() {
  const rows = iqacMembers2024To2027.map((row) => ({
    srNo: (
      <span className="font-semibold text-red-600 whitespace-nowrap">
        {row.srNo}
      </span>
    ),
    composition: (
      <span className="font-semibold text-gray-900 dark:text-white">
        {row.composition}
      </span>
    ),
    members: (
      <ul className="space-y-1.5">
        {row.members.map((name) => (
          <li key={name} className="text-sm text-gray-700 dark:text-gray-200">
            {name}
          </li>
        ))}
      </ul>
    ),
  }));

  return (
    <div className="space-y-8">
      <div>
        <span className="text-red-600 font-semibold uppercase tracking-[3px] text-sm">
          Statutory Body
        </span>
        <h3 className="mt-3 font-bold text-2xl text-gray-900 dark:text-white">
          Composition of IQAC for the Year 2024 to 2027
        </h3>
      </div>

      <IQACResponsiveTable columns={columns} rows={rows} />
    </div>
  );
}
