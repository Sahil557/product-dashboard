import { createContext, useContext } from "react";

export type ThemeMode = "light" | "dark";

interface ContextType {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
}

export const SystemAppearanceContext =
  createContext<ContextType | null>(null);

export function useThemeMode() {
  const ctx = useContext(SystemAppearanceContext);
  if (!ctx) throw new Error("useThemeMode must be used inside provider");
  return ctx;
}