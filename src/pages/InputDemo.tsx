import { useState } from "react";
import { InputField } from "../components/InputField";

export default function InputDemo() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="space-y-6 max-w-md">
      {/* Outlined + clearable */}
      <InputField
        label="Username"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        helperText="This is a helper text"
        variant="outlined"
        size="md"
        clearable
      />

      {/* Filled + password toggle + error */}
      <InputField
        label="Password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        passwordToggle
        variant="filled"
        size="lg"
        invalid={!password}
        errorMessage="Password is required"
      />

      {/* Ghost + disabled */}
      <InputField
        label="Disabled Field"
        placeholder="Can't type here"
        disabled
        variant="ghost"
      />

      {/* Loading state */}
      <InputField
        label="Loading State"
        placeholder="Fetching data..."
        value="..."
        loading
      />
    </div>
  );
}
