import React, { type ReactNode, type MouseEvent } from "react";
import { twMerge } from "tailwind-merge";
import Icon from "./Icon.tsx";
import type { IconName } from "./Icon.tsx";
export type ButtonProps = {
  children?: ReactNode;
  variant?: "contained" | "outlined" | "text";
  color?: "primary";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  startIcon?: IconName;
  endIcon?: IconName;
  fullWidth?: boolean;
  loading?: boolean;
  className?: string;
  iconClassName?: string;
  iconSize?: number;
  ariaLabel?: string;
  strokeWidth?: number;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<ButtonProps> = ({
  children,
  startIcon,
  endIcon,
  variant = "contained",
  color = "primary",
  size = "md",
  className = "",
  disabled = false,
  fullWidth = false,
  loading = false,
  iconClassName = "",
  iconSize = 18,
  ariaLabel,
  strokeWidth,
  onClick,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center gap-2 justify-center font-medium rounded transition-colors duration-200 focus:outline-none text-nowrap";

  const sizeClasses: Record<string, string> = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const variantClasses: Record<
    string,
    Record<string, string>
  > = {
    contained: {
      primary:
        "bg-foreground text-white hover:bg-wait active:bg-foreground active:ring-4 active:ring-ringlet active:ring-offset-0 cursor-pointer disabled:bg-ringlet disabled:cursor-not-allowed disabled:ring-0 disabled:ring-offset-0 transition-all duration-200 ease-out active:scale-[0.98]",
    },
    outlined: {
      primary:
        "bg-backdrop text-foreground border border-foreground hover:bg-wait hover:text-white active:text-foreground active:bg-backdrop active:ring-4 active:ring-ringlet active:ring-offset-0 cursor-pointer disabled:bg-white disabled:text-ringlet disabled:border-ringlet disabled:cursor-not-allowed disabled:ring-0 disabled:ring-offset-0 transition-all duration-200 ease-out active:scale-[0.98]",
    },
    text: {
      primary:
        "text-foreground hover:text-wait cursor-pointer disabled:cursor-not-allowed disabled:text-ringlet disabled:hover:bg-transparent transition-all duration-200 ease-out active:scale-[0.98]",
    },
  };

  const classes = twMerge(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant][color],
    fullWidth && "w-full",
    className
  );

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    onClick?.(event);
  };

  return (
    <button
      {...props}
      className={classes}
      disabled={disabled || loading}
      onClick={handleClick}
      aria-label={ariaLabel}
    >
      {loading && <Icon name="TaskAdd02Icon" className="animate-spin" size={iconSize} />}
      {startIcon && !loading && (
        <Icon
          name={startIcon}
          size={iconSize}
          className={twMerge("mt-0.5", iconClassName)}
          strokeWidth={strokeWidth}
        />
      )}
      {children}
      {endIcon && !loading && (
        <Icon
          name={endIcon}
          size={iconSize}
          className={twMerge("mt-0.5", iconClassName)}
          strokeWidth={strokeWidth}
        />
      )}
    </button>
  );
};

export default Button;