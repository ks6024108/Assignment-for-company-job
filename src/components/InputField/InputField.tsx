import React, { useState } from "react";
import { InputWrapper } from "./InputWrapper";
import { InputCore } from "./InputCore";
import { InputActions } from "./InputActions";
import { InputFieldProps } from "./types";

export const InputField: React.FC<InputFieldProps> = ({
  id = "input-" + Math.random().toString(36).slice(2, 9),
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
  passwordToggle = false,
  loading = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <InputWrapper
      label={label}
      helperText={helperText}
      errorMessage={errorMessage}
      invalid={invalid}
      id={id}
    >
      <div className="relative flex items-center">
        <InputCore
          id={id}
          type={passwordToggle && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          variant={variant}
          inputSize={size} // ✅ changed from size → inputSize
          invalid={invalid}
        />

        <InputActions
          clearable={clearable}
          passwordToggle={passwordToggle && type === "password"}
          loading={loading}
          value={value}
          disabled={disabled}
          showPassword={showPassword}
          onClear={() =>
            onChange?.({
              target: { value: "" },
            } as React.ChangeEvent<HTMLInputElement>)
          }
          onTogglePassword={() => setShowPassword((prev) => !prev)}
        />
      </div>
    </InputWrapper>
  );
};

export default InputField;
