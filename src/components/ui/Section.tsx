import React from "react";
import { twMerge } from "tailwind-merge";
import type { ReactNode, MouseEvent } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  onClick?: (e?: MouseEvent<HTMLDivElement>) => void;
}

const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  onClick,
}) => {
  return (
    <div
      className={twMerge(
        "mx-auto max-w-7xl",
        onClick ? "cursor-pointer" : "",
        className,
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Section;
