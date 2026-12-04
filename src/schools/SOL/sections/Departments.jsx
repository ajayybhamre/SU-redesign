import departmentsData from "../data/departmentsData";

const Departments = () => (
  <section className="py-6">
    <h3 className="text-2xl font-bold">Departments</h3>
    <ul className="mt-4 list-disc ml-6 text-gray-600">
      {departmentsData.map((department) => (
        <li key={department.slug}>{department.name}</li>
      ))}
    </ul>
  </section>
);

export default Departments;