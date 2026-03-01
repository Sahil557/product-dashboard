import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  SystemAppearanceContext,
  type ThemeMode,
} from "./theme-context";

export function SystemAppearanceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem("mode") as ThemeMode | null;
    if (stored) return stored;

    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    return prefersDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(mode);
    localStorage.setItem("mode", mode);
  }, [mode]);

  return (
    <SystemAppearanceContext.Provider value={{ mode, setMode }}>
      {children}
    </SystemAppearanceContext.Provider>
  );
}