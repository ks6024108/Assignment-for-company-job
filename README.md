React Component Development Assignment
This repository contains two reusable UI components built with React, TypeScript, and TailwindCSS:
• InputField → A flexible, accessible input component with multiple variants, states, and actions.
• DataTable → A generic, type-safe table with sorting, selection, loading, and empty states.
🚀 Tech Stack
• React + Vite + TypeScript
• TailwindCSS
• TypeScript for strong typing
• (Optional) Jest + React Testing Library for tests
📂 Folder Structure
src/
├─ components/
│ ├─ InputField/
│ │ ├─ InputField.tsx
│ │ ├─ InputWrapper.tsx
│ │ ├─ InputCore.tsx
│ │ ├─ InputActions.tsx
│ │ ├─ types.ts
│ │ └─ index.ts
│ │
│ ├─ DataTable/
│ │ ├─ DataTable.tsx
│ │ ├─ DataTableHeader.tsx
│ │ ├─ DataTableBody.tsx
│ │ ├─ types.ts
│ │ └─ index.ts
│
├─ pages/
│ ├─ InputDemo.tsx
│ ├─ TableDemo.tsx
│
├─ App.tsx
└─ main.tsx
🎯 Features
InputField
• Label, placeholder, helper text, and error message
• States: disabled, invalid, loading
• Variants: filled, outlined, ghost
• Sizes: small, medium, large
• Optional: clear button, password toggle
• Light & dark theme support
• Accessible with ARIA attributes
DataTable
• Display tabular data with customizable columns
• Sorting per column (asc/desc)
• Row selection: single or multiple
• Loading & empty state handling
• Responsive with horizontal scroll (overflow-x-auto)
• Accessible with ARIA support
🛠️ Installation & Setup

# Clone repo

git clone <your-repo-url>
cd <your-repo-name>

# Install dependencies

npm install

# Run dev server

npm run dev

👉 The app will be available at: http://localhost:5173
📊 Usage
InputField Example
import { useState } from "react";
import { InputField } from "./components/InputField";

function Example() {
const [value, setValue] = useState("");

return (
<InputField
label="Username"
placeholder="Enter username"
value={value}
onChange={(e) => setValue(e.target.value)}
helperText="This is a helper text"
variant="outlined"
size="md"
clearable
/>
);
}
DataTable Example
import { DataTable, Column } from "./components/DataTable";

interface User {
id: number;
name: string;
age: number;
email: string;
}

const data: User[] = [
{ id: 1, name: "Alice", age: 24, email: "alice@example.com" },
{ id: 2, name: "Bob", age: 30, email: "bob@example.com" },
];

const columns: Column<User>[] = [
{ key: "name", title: "Name", dataIndex: "name", sortable: true },
{ key: "age", title: "Age", dataIndex: "age", sortable: true },
{ key: "email", title: "Email", dataIndex: "email" },
];

function Example() {
return (
<DataTable
data={data}
columns={columns}
selectable
selectionMode="multiple"
onRowSelect={(rows) => console.log("Selected:", rows)}
/>
);
}
✅ Requirements Covered
✔️ React + TypeScript + TailwindCSS
✔️ Two reusable, scalable components
✔️ Responsive design
✔️ Accessibility (ARIA support)
✔️ Demo pages (InputDemo, TableDemo)
⭕ (Optional) Storybook setup
⭕ (Optional) Basic tests (Jest/RTL)
📘 Deliverables
• GitHub repository with clear folder structure
• README (this file) with setup + usage instructions
• Demo pages to showcase all interactive states
💡 Approach & Scalability
• Componentization: Split into sub-components for maintainability
• Type Safety: Centralized types.ts for consistent typing
• Theming: Dark mode via Tailwind’s dark: classes
• Accessibility: ARIA attributes for error handling and row selection
• Future Improvements: Pagination, server-side sorting, form integration, Storybook, automated tests
✨ Author’s Note: This project demonstrates modern React + TypeScript best practices with a focus on reusability, accessibility, and scalability. Both components can be easily extended for real-world applications.
