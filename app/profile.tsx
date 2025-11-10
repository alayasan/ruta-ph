import { ScrollView, Text, View } from "react-native";
import { ThemeToggle } from "../components/theme-toggle";

export default function ProfileScreen() {
  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="items-center justify-center p-5">
        <Text className="text-3xl font-bold mb-3 text-blue-600 dark:text-blue-400">
          Profile Screen
        </Text>
        <Text className="text-gray-700 dark:text-gray-300 mb-6">
          This is a standalone route outside of tabs
        </Text>

        <View className="mt-5 p-4 bg-green-100 dark:bg-green-900/30 rounded-lg mb-8">
          <Text className="text-green-800 dark:text-green-300">
            ✓ Tailwind is working!
          </Text>
        </View>

        {/* Theme Toggle Component */}
        <View className="w-full max-w-md">
          <ThemeToggle />
        </View>

        {/* Demo Cards */}
        <View className="w-full max-w-md mt-8 gap-4">
          <View className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Card Example
            </Text>
            <Text className="text-gray-600 dark:text-gray-400">
              This card automatically adapts to light and dark mode using
              Tailwind&apos;s dark: prefix.
            </Text>
          </View>

          <View className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg border-2 border-purple-300 dark:border-purple-700">
            <Text className="text-lg font-semibold text-purple-900 dark:text-purple-200 mb-2">
              🎨 Themed Card
            </Text>
            <Text className="text-purple-700 dark:text-purple-300">
              Colors automatically adjust based on the selected theme.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
