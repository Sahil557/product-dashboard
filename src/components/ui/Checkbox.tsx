import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "type" | "checked" | "onChange"> {
  id: string | number;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel?: string;
  className?: string;
  label?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id,
      checked,
      onChange,
      ariaLabel,
      className,
      label,
      required = false,
      disabled = false,
      ...rest
    },
    ref
  ) => {
    return (
      <label
        htmlFor={id.toString()}
        className={twMerge(
          "relative flex items-center gap-2 select-none",
          disabled && "opacity-80"
        )}
      >
        <input
          id={id.toString()}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-label={ariaLabel}
          required={required}
          disabled={disabled}
          className="sr-only peer"
          ref={ref}
          {...rest}
        />

        <span
          className={twMerge(
            "w-4 h-4 shadow rounded-sm border border-stone",
            "flex items-center justify-center cursor-pointer",
            "transition-all duration-200 ease-out",
            checked && "bg-foreground border-foreground",
            !checked && "bg-background hover:border-abyss",
            !disabled && "active:ring-2 active:ring-ringlet",
            disabled &&
              "cursor-not-allowed bg-ringlet border-stone hover:border-stone",
            className
          )}
        >
          {checked && (
            <svg
              className={twMerge(
                "w-4 h-4",
                disabled ? "text-foreground" : "text-white"
              )}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4l3.3 3.3 7.3-7.3a1 1 0 011.4 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </span>

        {label && (
          <span
            className={twMerge(
              "text-sm text-primary cursor-pointer",
              required && "after:content-['*'] after:text-alert after:ml-0.5",
              disabled && "text-stone cursor-not-allowed"
            )}
          >
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;