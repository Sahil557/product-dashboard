import React from "react";
import { twMerge } from "tailwind-merge";
import type { ReactNode, MouseEvent } from "react";

interface CardWrapperProps {
  children: ReactNode;
  className?: string;
  noShadow?: boolean;
  noBorder?: boolean;
  onClick?: (e?: MouseEvent<HTMLDivElement>) => void;
}

const CardWrapper: React.FC<CardWrapperProps> = ({
  children,
  className = "",
  noShadow = false,
  noBorder = false,
  onClick
}) => {
  return (
    <div
      className={twMerge(
        "bg-surface rounded-lg p-4",
        noShadow ? "" : "shadow-md",
        noBorder ? "" : "border border-mist",
        onClick ? "cursor-pointer" : "",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default CardWrapper;