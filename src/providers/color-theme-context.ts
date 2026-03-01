import { createContext, useContext } from "react";

export type ColorTheme =
  | "amethyst"
  | "sprout"
  | "cyan"
  | "fuchsia"
  | "amber"
  | "rose"
  | "wood";

interface ThemeContextType {
  theme: ColorTheme;
  setTheme: (theme: ColorTheme) => void;
}

export const ThemeContext =
  createContext<ThemeContextType | null>(null);

export function useColorTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useColorTheme must be used inside provider");
  return ctx;
}