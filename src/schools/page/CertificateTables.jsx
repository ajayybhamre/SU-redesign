// Fee tables for the ICSI / ICAI courses on the Commerce & Management page.
export default function CertificateTables({ tables }) {
  return (
    <div className="mt-20 grid gap-10 lg:grid-cols-2">
      {tables.map((table) => (
        <div key={table.heading}>
          <h3 className="mb-5 font-[var(--font-display)] text-2xl font-bold leading-tight text-[var(--ink)]">{table.heading}</h3>
          <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)]">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="bg-[var(--surface-muted)] text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {table.columns.map((column, index) => (
                    <th key={column} scope="col" className={`whitespace-nowrap px-5 py-4 ${index === table.columns.length - 1 ? "text-right" : ""}`}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.join("|")} className="border-t border-[var(--line)]">
                    {row.map((cell, index) => (
                      <td
                        key={index}
                        className={`px-5 py-4 text-[15px] ${
                          index === 0
                            ? "w-16 font-bold text-[var(--brand-red-600)]"
                            : index === row.length - 1
                              ? "whitespace-nowrap text-right font-semibold text-[var(--ink)]"
                              : "text-[var(--ink)]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
