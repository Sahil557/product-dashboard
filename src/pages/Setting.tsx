import React, { useEffect, useState } from "react";
import { CardWrapper, Column, Row, Typography } from "../components/ui";
import ThemeSwitcher from "../providers/ThemeSwitcher";
import { useThemeMode } from "../providers/theme-context";

const Setting: React.FC = () => {
  const { mode, setMode } = useThemeMode();
  const [mounted, setMounted] = useState(false);
  const modes = [
    { key: "light", img: "/light.png", label: "Light" },
    { key: "dark", img: "/dark.png", label: "Dark" },
    { key: "system", img: "/auto.png", label: "Auto" },
  ];

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!mounted) return null;

  const handleModeChange = (key: "light" | "dark" | "system") => {
    if (key === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTimeout(() => setMode(prefersDark ? "dark" : "light"), 0);
    } else {
      setMode(key);
    }
  };

  return (
    <>
      <Typography color="text-foreground" variant="xl">
        Settings
      </Typography>

      <CardWrapper className="mt-4 h-[calc(100vh-160px)]" noBorder>
        <Column className="mb-5 space-y-6">
          <Typography weight="medium">System Accessibility</Typography>
          <Row className="gap-10">
            <Column className="space-y-1">
              <Typography weight="medium">Theme Preference</Typography>
              <Typography color="text-literal">
                Set the vibe of your app experience.
              </Typography>
            </Column>

            <Row className="gap-5">
              <ThemeSwitcher />
            </Row>
          </Row>

          <Row className="gap-10 items-start">
            <Column className="space-y-1">
              <Typography weight="medium">System Appearance</Typography>
              <Typography color="text-literal">
                Choose light, dark, or match your device’s setting for seamless switching.
              </Typography>
            </Column>

            <Row className="gap-6">
              {modes.map(({ key, img, label }) => (
                <Column
                  key={key}
                  onClick={() =>
                    handleModeChange(key as "light" | "dark" | "system")
                  }
                  className={`${
                    key !== "system" && mode === key
                      ? "cursor-not-allowed"
                      : "cursor-pointer hover:scale-110 transition-transform"
                  }`}
                >
                  <div
                    className={`relative w-30 h-16 border rounded-lg overflow-hidden ${
                      key !== "system" && mode === key
                        ? "border-2 border-foreground"
                        : "border-silver"
                    } ${key === "dark" ? "bg-slate" : ""}`}
                  >
                    <img
                      src={img}
                      alt={label}
                      className="object-contain px-1 pt-1 w-full h-full"
                    />
                  </div>
                  <Typography variant="sm">{label}</Typography>
                </Column>
              ))}
            </Row>
          </Row>
        </Column>
      </CardWrapper>
    </>
  );
};

export default Setting;