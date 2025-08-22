import React from "react";
import { Column } from "./types";

interface DataTableBodyProps<T> {
  data: T[];
  columns: Column<T>[];
  selectable?: boolean;
  selectionMode?: "single" | "multiple";
  selectedRows: T[];
  toggleRow: (row: T) => void;
}

export function DataTableBody<T extends { id: string | number }>({
  data,
  columns,
  selectable,
  selectionMode = "multiple",
  selectedRows,
  toggleRow,
}: DataTableBodyProps<T>) {
  if (data.length === 0) {
    return (
      <tbody>
        <tr>
          <td
            colSpan={columns.length + (selectable ? 1 : 0)}
            className="text-center py-6 text-gray-500 dark:text-gray-400"
          >
            No data available
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {data.map((row) => {
        const isSelected = selectedRows.includes(row);

        return (
          <tr
            key={row.id}
            className={`border-t hover:bg-gray-50 dark:hover:bg-gray-700 ${
              isSelected ? "bg-blue-50 dark:bg-blue-900" : ""
            }`}
          >
            {selectable && (
              <td className="p-2">
                {selectionMode === "multiple" ? (
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleRow(row)}
                    aria-label={`Select row ${row.id}`}
                  />
                ) : (
                  <input
                    type="radio"
                    name="row-select"
                    checked={isSelected}
                    onChange={() => toggleRow(row)}
                    aria-label={`Select row ${row.id}`}
                  />
                )}
              </td>
            )}

            {columns.map((col) => (
              <td
                key={col.key}
                className="p-2 text-sm text-gray-700 dark:text-gray-200"
              >
                {String(row[col.dataIndex])}
              </td>
            ))}
          </tr>
        );
      })}
    </tbody>
  );
}
