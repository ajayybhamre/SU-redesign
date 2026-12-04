// TODO: list this school's laboratories, e.g. "Computer Networks Laboratory".
const laboratories = [];

const Labs = () => (
  <section className="py-6">
    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Laboratories</h3>
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {laboratories.map((laboratory) => (
        <li key={laboratory} className="rounded-lg border border-red-100 bg-red-50/50 px-4 py-3 text-gray-700 dark:border-red-900 dark:bg-red-950/20 dark:text-gray-300">
          {laboratory}
        </li>
      ))}
    </ul>
  </section>
);

export default Labs;