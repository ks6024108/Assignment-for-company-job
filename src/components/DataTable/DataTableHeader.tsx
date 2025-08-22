import React from "react";
import { Column } from "./types";

interface DataTableHeaderProps<T> {
  columns: Column<T>[];
  selectable?: boolean;
  sortConfig: { key: keyof T; direction: "asc" | "desc" } | null;
  onSort: (key: keyof T) => void;
}

export function DataTableHeader<T>({
  columns,
  selectable,
  sortConfig,
  onSort,
}: DataTableHeaderProps<T>) {
  return (
    <thead className="bg-gray-100 dark:bg-gray-800">
      <tr>
        {selectable && <th className="p-2 w-10"></th>}
        {columns.map((col) => (
          <th
            key={col.key}
            className={`p-2 text-left text-sm font-semibold text-gray-700 dark:text-gray-200 ${
              col.sortable ? "cursor-pointer select-none" : ""
            }`}
            onClick={() => col.sortable && onSort(col.dataIndex)}
          >
            {col.title}
            {col.sortable && sortConfig?.key === col.dataIndex && (
              <span>{sortConfig.direction === "asc" ? " 🔼" : " 🔽"}</span>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}
