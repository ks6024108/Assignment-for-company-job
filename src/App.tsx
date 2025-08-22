import InputDemo from "./pages/InputDemo";
import TableDemo from "./pages/TableDemo";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-6 space-y-12">
      <header>
        <h1 className="text-3xl font-bold">Component Demos</h1>
        <p className="text-gray-600 dark:text-gray-400">
          React · TypeScript · TailwindCSS
        </p>
      </header>

      <section>
        <h2 className="text-xl font-semibold mb-4">🔹 DataTable Demo</h2>
        <TableDemo />
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">🔹 InputField Demo</h2>
        <InputDemo />
      </section>
    </div>
  );
}

export default App;
