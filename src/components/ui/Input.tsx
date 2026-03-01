import React, { useState, useId } from "react";
import type { ChangeEvent } from "react";
import { twMerge } from "tailwind-merge";
import Icon from "./Icon";
import type { IconName } from "./Icon";

export type InputProps = {
  label?: string;
  required?: boolean;
  startIcon?: IconName;
  endIcon?: IconName;
  error?: string;
  containerClassName?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input: React.FC<InputProps> = ({
  label,
  required = false,
  startIcon,
  endIcon,
  error,
  containerClassName,
  className,
  disabled,
  type = "text",
  id,
  name,
  placeholder,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const inputId = id ?? name ?? generatedId;

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const baseClasses =
    "flex items-center w-full border rounded-lg px-3 py-2.5 transition-all duration-200 focus-within:border-foreground focus-within:ring-4 focus-within:ring-ringlet focus-within:ring-offset-0";

  const errorClasses = error
    ? "border-alert focus-within:ring-alert/5 focus-within:border-alert"
    : "border-silver focus-within:border-foreground";

  const disabledClasses = disabled
    ? "bg-shell cursor-not-allowed border border-fog placeholder:text-alert"
    : "";

  const iconColor = disabled ? "text-smoke" : "text-stone";

  const inputClasses = twMerge(
    "flex-1 bg-transparent outline-none focus:outline-none text-sm text-primary",
    disabled && "cursor-not-allowed placeholder:text-smoke",
    className,
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    props.onChange?.(e);
  };

  return (
    <div className={twMerge("w-full", containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block mb-1.5 text-sm font-medium text-primary"
        >
          {label} {required && <span className="text-alert ml-0.5">*</span>}
        </label>
      )}

      <div className={twMerge(baseClasses, errorClasses, disabledClasses)}>
        {startIcon && (
          <Icon
            name={startIcon}
            className={twMerge("mr-2 shrink-0", iconColor)}
          />
        )}

        <input
          id={inputId}
          name={name}
          type={inputType}
          disabled={disabled}
          className={inputClasses}
          placeholder={placeholder}
          {...props}
          onChange={handleChange}
        />

        {isPassword ? (
          <Icon
            name={showPassword ? "ViewOffSlashIcon" : "ViewOffIcon"}
            className={twMerge("shrink-0 cursor-pointer", iconColor)}
            onClick={() => setShowPassword(!showPassword)}
          />
        ) : (
          endIcon && (
            <Icon
              name={endIcon}
              className={twMerge("ml-2 shrink-0", iconColor)}
            />
          )
        )}
      </div>

      {error && <p className="mt-1 text-xs text-alert">{error}</p>}
    </div>
  );
};

export default Input;
