import React from "react";
import { twMerge } from "tailwind-merge";
import Icon from "./Icon";
import type { IconName } from "./Icon";

export type ChipProps = {
  label: React.ReactNode;
  variant?: "contained" | "outlined" | "text" | "soft";
  color?: "primary";
  size?: "sm" | "md" | "lg";
  avatar?: string | React.ReactNode;
  startIcon?: IconName;
  endIcon?: IconName;
  onClick?: () => void;
  onDelete?: () => void;
  className?: string;
  disabled?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

const Chip: React.FC<ChipProps> = ({
  label,
  variant = "contained",
  color = "primary",
  size = "md",
  avatar,
  startIcon,
  endIcon,
  onClick,
  className,
  disabled = false,
  ...props
}) => {
  const isClickable = !!onClick && !disabled;

  const baseClasses =
    "inline-flex items-center justify-center rounded-full font-medium select-none whitespace-nowrap";

  const sizeClasses = {
    sm: "text-[10px] py-1 px-3",
    md: "text-xs py-1.5 px-4",
    lg: "text-sm py-1.5 px-4",
  };

  const variantClasses = {
    contained: {
      primary: "bg-foreground text-white",
    },
    outlined: {
      primary: "border border-foreground text-foreground",
    },
    text: {
      primary: "text-foreground",
    },
    soft: {
      primary: "border border-backdrop bg-backdrop text-foreground",
    },
  };

  const classes = twMerge(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant][color],
    isClickable && "cursor-pointer active:scale-[0.97]",
    disabled && "opacity-50 cursor-not-allowed",
    className,
  );

  return (
    <div
      className={classes}
      onClick={isClickable ? onClick : undefined}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (isClickable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick?.();
        }
      }}
      {...props}
    >
      {avatar && typeof avatar === "string" ? (
        <img
          src={avatar}
          alt="avatar"
          className="w-5 h-5 mr-1 rounded-full object-cover shrink-0"
        />
      ) : (
        avatar
      )}

      {startIcon && <Icon name={startIcon} className="mr-1" />}

      <span>{label}</span>

      {endIcon && <Icon name={endIcon} className="ml-1" />}
    </div>
  );
};

export default Chip;
