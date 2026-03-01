"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type ThemeName = "bistro" | "zest" | "artisan";

interface ThemeContextValue {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
  label: string;
}

const LABELS: Record<ThemeName, string> = {
  bistro: "Modern Bistro",
  zest: "Zest & Logic",
  artisan: "Artisan Digital",
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("bistro");

  const setTheme = useCallback((t: ThemeName) => {
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, label: LABELS[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export { LABELS };
