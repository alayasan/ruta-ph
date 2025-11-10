import React from "react";
import { Pressable, Text, View } from "react-native";
import { useTheme } from "../contexts/theme-context";
import type { ThemeMode } from "../types/theme";

export function ThemeToggle() {
  const { themeMode, setThemeMode, effectiveTheme } = useTheme();

  const themes: { mode: ThemeMode; label: string; icon: string }[] = [
    { mode: "light", label: "Light", icon: "☀️" },
    { mode: "dark", label: "Dark", icon: "🌙" },
    { mode: "system", label: "System", icon: "💻" },
  ];

  return (
    <View className="w-full">
      <Text className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
        Theme Preference
      </Text>
      <View className="flex-row gap-3">
        {themes.map(({ mode, label, icon }) => (
          <Pressable
            key={mode}
            onPress={() => setThemeMode(mode)}
            className={`
              flex-1 p-4 rounded-xl border-2
              ${
                themeMode === mode
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30"
                  : "border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
              }
            `}
          >
            <Text className="text-2xl text-center mb-1">{icon}</Text>
            <Text
              className={`
                text-center font-medium
                ${
                  themeMode === mode
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300"
                }
              `}
            >
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
      <View className="mt-4 p-3 rounded-lg bg-gray-100 dark:bg-gray-800">
        <Text className="text-sm text-gray-600 dark:text-gray-400">
          Current: <Text className="font-semibold">{themeMode}</Text> mode
          {themeMode === "system" && <Text> (using {effectiveTheme})</Text>}
        </Text>
      </View>
    </View>
  );
}
