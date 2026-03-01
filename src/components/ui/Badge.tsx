import React from "react";
import { twMerge } from "tailwind-merge";

type DotPosition = "top-right" | "top-left" | "bottom-right" | "bottom-left";

type BadgeProps = {
  children: React.ReactNode;
  badgeContent?: number | string;
  dot?: boolean;
  color?: "primary";
  className?: string;
  dotSize?: number;
  dotPosition?: DotPosition;
  offsetX?: number;
  offsetY?: number;
  dotColor?: string;
};

const Badge: React.FC<BadgeProps> = ({
  children,
  badgeContent,
  dot = false,
  color = "primary",
  className,
  dotSize = 6,
  dotPosition = "top-right",
  offsetX = 0,
  offsetY = 0,
  dotColor,
}) => {
  const colorClasses = {
    primary: "bg-foreground text-primary",
  };

  const displayContent =
    typeof badgeContent === "number" && badgeContent > 9 ? "9+" : badgeContent;

  const showBadge = badgeContent !== undefined || dot;

  const positionClasses: Record<DotPosition, string> = {
    "top-right": "top-0 right-0",
    "top-left": "top-0 left-0",
    "bottom-right": "bottom-0 right-0",
    "bottom-left": "bottom-0 left-0",
  };

  const isHexColor = typeof dotColor === "string" && dotColor.startsWith("#");

  return (
    <div className={twMerge("relative inline-flex", className)}>
      {children}

      {showBadge && (
        <span
          className={twMerge(
            "absolute flex items-center bg-string justify-center rounded-full",
            dot ? "" : colorClasses[color],
            !dot
              ? "min-w-2 max-h-4 px-1 text-[8px] bg-string -top-1 -right-2 text-foreground font-bold"
              : positionClasses[dotPosition],
          )}
          style={
            dot
              ? {
                  width: dotSize,
                  height: dotSize,
                  transform: `translate(${offsetX}px, ${offsetY}px)`,
                  backgroundColor: isHexColor ? dotColor : undefined,
                }
              : undefined
          }
        >
          {!dot && displayContent}
        </span>
      )}
    </div>
  );
};

export default Badge;
