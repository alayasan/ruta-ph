import React from "react";
import { useTheme } from "../contexts/theme-context";
import type { ThemeMode } from "../types/theme";
import { Sun, Moon, Monitor } from "lucide-react";

export function ThemeToggle() {
  const { themeMode, setThemeMode, effectiveTheme } = useTheme();

  const themes: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: "light", label: "Light", icon: <Sun size={24} /> },
    { mode: "dark", label: "Dark", icon: <Moon size={24} /> },
    { mode: "system", label: "System", icon: <Monitor size={24} /> },
  ];

  return (
    <div className="w-full">
      <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
        Theme Preference
      </h3>
      <div className="flex gap-3">
        {themes.map(({ mode, label, icon }) => (
          <button
            key={mode}
            onClick={() => setThemeMode(mode)}
            className={`flex-1 rounded-xl border-2 p-4 transition-colors ${
              themeMode === mode
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                : "border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-800"
            }`}
          >
            <div className="mb-1 text-center text-2xl">{icon}</div>
            <div
              className={`text-center font-medium ${
                themeMode === mode
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-700 dark:text-gray-300"
              }`}
            >
              {label}
            </div>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-gray-100 p-3 dark:bg-gray-800">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Current: <span className="font-semibold">{themeMode}</span> mode
          {themeMode === "system" && <span> (using {effectiveTheme})</span>}
        </p>
      </div>
    </div>
  );
}
