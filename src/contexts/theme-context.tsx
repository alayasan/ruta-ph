import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeContextType, ThemeMode } from "../types";

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "@ruta-ph/theme-mode";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(ThemeMode.System);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved theme preference on mount
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (
        savedTheme &&
        Object.values(ThemeMode).includes(savedTheme as ThemeMode)
      ) {
        setThemeModeState(savedTheme as ThemeMode);
      }
    } catch (error) {
      console.error("Failed to load theme preference:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Determine effective theme based on system preference
  const getSystemTheme = (): "light" | "dark" => {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  // Calculate the effective theme based on themeMode and system preference
  const effectiveTheme: "light" | "dark" =
    themeMode === ThemeMode.System ? getSystemTheme() : themeMode;

  // Apply the theme to document
  useEffect(() => {
    if (isLoaded) {
      const htmlElement = document.documentElement;
      if (effectiveTheme === "dark") {
        htmlElement.classList.add("dark");
      } else {
        htmlElement.classList.remove("dark");
      }
    }
  }, [effectiveTheme, isLoaded]);

  // Listen to system theme changes
  useEffect(() => {
    if (themeMode !== ThemeMode.System) return;

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      setThemeModeState(ThemeMode.System);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [themeMode]);

  // Handle theme mode changes
  const setThemeMode = (mode: ThemeMode) => {
    try {
      setThemeModeState(mode);
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (error) {
      console.error("Failed to save theme preference:", error);
    }
  };

  // Don't render children until theme is loaded to prevent flash
  if (!isLoaded) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode, effectiveTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
