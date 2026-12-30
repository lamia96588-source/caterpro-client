import type { ReactNode } from "react";

export interface Column<T> {
  label: string;
  cell: (row: T) => ReactNode;
}

interface Props<T> {
  caption: string;
  columns: Column<T>[];
  rows: T[];
}

/** A table on wide screens. On phones each row becomes a card with labels. */
export function DataTable<T extends { _id: string }>({ caption, columns, rows }: Props<T>) {
  return (
    <div className="overflow-x-auto md:rounded-xl md:border md:bg-card">
      <table className="w-full text-left max-md:block">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b bg-muted text-sm max-md:sr-only">
          <tr>
            {columns.map(({ label }) => (
              <th key={label} scope="col" className="px-3 py-3 font-semibold whitespace-nowrap">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:grid max-md:gap-4 md:divide-y">
          {rows.map((row) => (
            <tr key={row._id} className="max-md:block max-md:rounded-xl max-md:border max-md:bg-card max-md:p-4">
              {columns.map(({ label, cell }) => (
                <td
                  key={label}
                  data-label={label}
                  className="px-3 py-3.5 align-middle max-md:flex max-md:items-center max-md:justify-between max-md:gap-6 max-md:px-0 max-md:py-2 max-md:text-right max-md:before:shrink-0 max-md:before:text-left max-md:before:text-sm max-md:before:text-muted-foreground max-md:before:content-[attr(data-label)]"
                >
                  {cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
