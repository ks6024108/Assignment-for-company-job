import React from "react";

interface InputCoreProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  variant: "filled" | "outlined" | "ghost";
  inputSize: "sm" | "md" | "lg"; // ✅ renamed from "size"
  invalid?: boolean;
}

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

const variantClasses = {
  filled:
    "bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400",
  outlined:
    "border border-gray-400 dark:border-gray-500 focus:border-blue-600 dark:focus:border-blue-400",
  ghost:
    "border-b border-gray-400 dark:border-gray-500 focus:border-blue-600 dark:focus:border-blue-400 bg-transparent",
};

export const InputCore: React.FC<InputCoreProps> = ({
  variant,
  inputSize,
  invalid,
  className,
  ...props
}) => {
  return (
    <input
      {...props}
      className={`
        w-full rounded-md outline-none transition
        ${sizeClasses[inputSize]}
        ${variantClasses[variant]}
        ${invalid ? "border-red-500 dark:border-red-400" : ""}
        ${
          props.disabled
            ? "bg-gray-200 dark:bg-gray-800 cursor-not-allowed"
            : ""
        }
        ${className || ""}
      `}
      aria-invalid={invalid || undefined}
      aria-describedby={
        invalid
          ? `${props.id}-error`
          : props.id
          ? `${props.id}-helper`
          : undefined
      }
    />
  );
};
