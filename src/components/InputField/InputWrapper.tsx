import React from "react";

interface InputWrapperProps {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  invalid?: boolean;
  children: React.ReactNode;
  id?: string;
}

export const InputWrapper: React.FC<InputWrapperProps> = ({
  label,
  helperText,
  errorMessage,
  invalid,
  children,
  id,
}) => {
  return (
    <div className="flex flex-col space-y-1 w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}

      {children}

      {invalid && errorMessage ? (
        <span id={`${id}-error`} className="text-sm text-red-500">
          {errorMessage}
        </span>
      ) : (
        helperText && (
          <span
            id={`${id}-helper`}
            className="text-sm text-gray-500 dark:text-gray-400"
          >
            {helperText}
          </span>
        )
      )}
    </div>
  );
};
