import { useColorTheme, type ColorTheme } from "../providers/color-theme-context";

const themes: ColorTheme[] = [
  "amethyst",
  "sprout",
  "cyan",
  "fuchsia",
  "amber",
  "rose",
  "wood",
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useColorTheme();

  return (
    <div className="flex gap-3">
      {themes.map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          className={`w-10 h-10 rounded-full border-2 transition-all
            ${theme === t
              ? "border-primary border-spacing-2 scale-110 cursor-not-allowed"
              : "border-transparent hover:scale-110 cursor-pointer"
            }
          `}
          style={{
            backgroundColor: getThemeColor(t),
          }}
          aria-label={`Switch to ${t} theme`}
        />
      ))}
    </div>
  );
}

/* Use the same values defined in your CSS accent tokens */
function getThemeColor(theme: ColorTheme) {
  const map: Record<ColorTheme, string> = {
    amethyst: "#753fc9",
    sprout: "#31ce75",
    cyan: "#10c4ef",
    fuchsia: "#db24b5",
    amber: "#f8aa07",
    rose: "#e6195b",
    wood: "#bb5444",
  };

  return map[theme];
}