export function DataTable({ columns, rows }) {
  return (
    <div className="overflow-hidden rounded-lg border border-steel bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-steel">
          <thead className="bg-slate-50">
            <tr>
              {columns.map((column) => (
                <th
                  className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-steel-dark"
                  key={column.key}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-steel">
            {rows.map((row) => (
              <tr className="hover:bg-slate-50" key={row.id}>
                {columns.map((column) => (
                  <td className="whitespace-nowrap px-4 py-4 text-sm text-navy" key={column.key}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
