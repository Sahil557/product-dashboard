import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  ThemeContext,
  type ColorTheme,
} from "./color-theme-context";

export function ThemePreferenceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [theme, setTheme] = useState<ColorTheme>(() => {
    const stored = localStorage.getItem("accent") as ColorTheme | null;
    return stored ?? "amethyst";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("accent", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}