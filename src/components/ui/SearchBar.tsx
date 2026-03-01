import React, { useRef } from "react";
import type { ChangeEvent } from "react";
import { twMerge } from "tailwind-merge";
import Icon from "./Icon";

type SearchBarProps = {
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
};

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search...",
  className,
  disabled = false,
  value,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={twMerge(
        "flex items-center gap-2 border rounded-md px-3 py-2 bg-background transition-colors",
        disabled
          ? "border-fog text-smoke bg-mist cursor-not-allowed"
          : " focus-within:border-foreground focus:ring-4 focus:ring-orchid",
        className
      )}
    >
      <Icon
        name="Search01Icon"
        size={20}
        className={twMerge(disabled ? "text-smoke" : "text-string")}
      />

      <input
        ref={inputRef}
        type="text"
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onChange={onChange}
        className={twMerge(
          "flex-1 bg-transparent outline-none text-sm text-primary placeholder:text-string",
          disabled && "cursor-not-allowed text-smoke placeholder:text-smoke"
        )}
      />
    </div>
  );
};

export default SearchBar;