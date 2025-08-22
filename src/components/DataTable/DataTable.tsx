import React, { useState } from "react";
import { DataTableHeader } from "./DataTableHeader";
import { DataTableBody } from "./DataTableBody";
import { DataTableProps } from "./types";

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  selectionMode = "multiple",
  onRowSelect,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T;
    direction: "asc" | "desc";
  } | null>(null);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  // Sorting logic
  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  // Sort handler
  const handleSort = (key: keyof T) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  // Row toggle handler
  const toggleRow = (row: T) => {
    let updated: T[] = [];

    if (selectionMode === "multiple") {
      updated = selectedRows.includes(row)
        ? selectedRows.filter((r) => r !== row)
        : [...selectedRows, row];
    } else {
      updated = [row];
    }

    setSelectedRows(updated);
    onRowSelect?.(updated);
  };

  return (
    <div className="overflow-x-auto w-full">
      {loading ? (
        <p className="text-center py-6 text-gray-500 dark:text-gray-300">
          Loading...
        </p>
      ) : (
        <table className="min-w-full border border-gray-300 dark:border-gray-600 rounded-md">
          <DataTableHeader
            columns={columns}
            selectable={selectable}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
          <DataTableBody
            data={sortedData}
            columns={columns}
            selectable={selectable}
            selectionMode={selectionMode}
            selectedRows={selectedRows}
            toggleRow={toggleRow}
          />
        </table>
      )}
    </div>
  );
}

export default DataTable;
