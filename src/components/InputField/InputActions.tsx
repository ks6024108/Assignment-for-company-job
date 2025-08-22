import React from "react";

interface InputActionsProps {
  clearable?: boolean;
  passwordToggle?: boolean;
  loading?: boolean;
  value?: string;
  disabled?: boolean;
  showPassword: boolean;
  onClear?: () => void;
  onTogglePassword?: () => void;
}

export const InputActions: React.FC<InputActionsProps> = ({
  clearable,
  passwordToggle,
  loading,
  value,
  disabled,
  showPassword,
  onClear,
  onTogglePassword,
}) => {
  return (
    <div className="absolute right-2 flex items-center space-x-2">
      {loading && (
        <div
          className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"
          aria-label="Loading"
        />
      )}

      {clearable && value && !disabled && (
        <button
          type="button"
          onClick={onClear}
          className="text-gray-500 hover:text-gray-700 text-sm dark:text-gray-300 dark:hover:text-gray-100"
          aria-label="Clear input"
        >
          ✕
        </button>
      )}

      {passwordToggle && (
        <button
          type="button"
          onClick={onTogglePassword}
          className="text-gray-500 hover:text-gray-700 text-sm dark:text-gray-300 dark:hover:text-gray-100"
          aria-label="Toggle password visibility"
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      )}
    </div>
  );
};
