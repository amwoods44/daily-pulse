"use client";

import React, { createContext, useContext, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { type ThemeId, type Theme, getTheme, defaultTheme } from "@/lib/themes";

interface ThemeContextValue {
  theme: Theme;
  themeId: ThemeId;
  setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "daily-pulse-theme";

// Helper to safely read from localStorage
function getStoredTheme(): ThemeId {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    return stored || defaultTheme;
  }
  return defaultTheme;
}

// Subscribe function for useSyncExternalStore
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

// Server snapshot
function getServerSnapshot(): ThemeId {
  return defaultTheme;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Use useSyncExternalStore for hydration-safe localStorage reading
  const storedTheme = useSyncExternalStore(subscribe, getStoredTheme, getServerSnapshot);
  const [themeId, setThemeId] = useState<ThemeId>(storedTheme);
  const isFirstRender = useRef(true);

  // Apply theme CSS variables when theme changes (using layout effect to avoid flash)
  useLayoutEffect(() => {
    const theme = getTheme(themeId);
    const root = document.documentElement;

    // Apply colors
    Object.entries(theme.colors).forEach(([key, value]) => {
      const cssVar = `--theme-${camelToKebab(key)}`;
      root.style.setProperty(cssVar, value);
    });

    // Apply typography
    root.style.setProperty("--font-heading", theme.typography.fontHeading);
    root.style.setProperty("--font-body", theme.typography.fontBody);
    root.style.setProperty("--font-mono", theme.typography.fontMono);

    // Apply texture settings
    root.setAttribute("data-theme", themeId);
    root.setAttribute("data-card-style", theme.texture.cardStyle);
    root.setAttribute("data-border-radius", theme.texture.borderRadius);
    root.setAttribute("data-shadow-style", theme.texture.shadowStyle);
    root.setAttribute("data-animation-style", theme.animation.style);
    root.setAttribute("data-animation-speed", theme.animation.speed);

    // Save to localStorage (skip on first render to avoid overwriting stored value)
    if (!isFirstRender.current) {
      localStorage.setItem(STORAGE_KEY, themeId);
    }
    isFirstRender.current = false;
  }, [themeId]);

  const setTheme = (id: ThemeId) => {
    // Add transition class for smooth theme switch
    const root = document.documentElement;
    root.classList.add("theme-transitioning");

    setThemeId(id);

    // Remove transition class after animation completes
    setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, 200);
  };

  const theme = getTheme(themeId);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

// Helper to convert camelCase to kebab-case
function camelToKebab(str: string): string {
  return str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
