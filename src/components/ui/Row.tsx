import React from "react";
import { twMerge } from "tailwind-merge";
import type { ReactNode, MouseEvent } from "react";

interface RowProps {
  children: ReactNode;
  className?: string;
  onClick?: (e?: MouseEvent<HTMLDivElement>) => void;
}

const Row: React.FC<RowProps> = ({ children, className = "", onClick }) => {
  return (
    <div
      className={twMerge(
        "flex justify-between items-center",
        onClick ? "cursor-pointer" : "",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Row;