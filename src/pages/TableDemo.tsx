import { useState } from "react";
import { DataTable, Column } from "../components/DataTable";

interface User {
  id: number;
  name: string;
  age: number;
  email: string;
}

const sampleData: User[] = [
  { id: 1, name: "Alice", age: 24, email: "alice@example.com" },
  { id: 2, name: "Bob", age: 30, email: "bob@example.com" },
  { id: 3, name: "Charlie", age: 28, email: "charlie@example.com" },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
];

export default function TableDemo() {
  const [selectedMultiple, setSelectedMultiple] = useState<User[]>([]);
  const [selectedSingle, setSelectedSingle] = useState<User[]>([]);

  return (
    <div className="space-y-10 w-full">
      {/* Multiple Selection Mode */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Multiple Selection</h3>
        <DataTable
          data={sampleData}
          columns={columns}
          selectable
          selectionMode="multiple"
          onRowSelect={(rows) => setSelectedMultiple(rows)}
        />
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Selected Rows:{" "}
          {selectedMultiple.map((u) => u.name).join(", ") || "None"}
        </p>
      </div>

      {/* Single Selection Mode */}
      <div>
        <h3 className="text-lg font-semibold mb-2">Single Selection</h3>
        <DataTable
          data={sampleData}
          columns={columns}
          selectable
          selectionMode="single"
          onRowSelect={(rows) => setSelectedSingle(rows)}
        />
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          Selected Row: {selectedSingle[0]?.name || "None"}
        </p>
      </div>
    </div>
  );
}
