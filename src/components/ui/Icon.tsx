import type { FC, MouseEventHandler } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import * as Icons from "@hugeicons/core-free-icons";

export type IconName = keyof typeof Icons;

interface IconProps {
  name: IconName;
  size?: number | string;
  strokeWidth?: number;
  className?: string;
  ariaLabel?: string;
  onClick?: MouseEventHandler<SVGSVGElement>;
}

const Icon: FC<IconProps> = ({
  name,
  size = 18,
  className,
  ariaLabel,
  strokeWidth,
  onClick,
}) => {
  const icon = Icons[name];

  if (!icon) {
    console.warn(`Icon "${name}" not found in Icons map.`);
    return null;
  }

  const combinedClassName = onClick
    ? `${className || ""} cursor-pointer`
    : className || "";

  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      strokeWidth={strokeWidth}
      className={`shrink-0 ${combinedClassName}`}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : "presentation"}
      onClick={onClick}
    />
  );
};

export default Icon;