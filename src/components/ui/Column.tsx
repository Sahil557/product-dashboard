import { forwardRef, type ReactNode } from "react";

interface ColumnProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const Column = forwardRef<HTMLDivElement, ColumnProps>(
  ({ children, className = "", onClick }, ref) => {
    return (
      <div
        ref={ref}
        className={`flex flex-col ${className}`}
        onClick={onClick}
      >
        {children}
      </div>
    );
  }
);

export default Column;