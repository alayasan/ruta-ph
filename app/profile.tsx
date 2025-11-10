import { Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 items-center justify-center p-5 bg-white">
      <Text className="text-3xl font-bold mb-5 text-blue-600">
        Profile Screen
      </Text>
      <Text className="text-gray-700">
        This is a standalone route outside of tabs
      </Text>
      <View className="mt-5 p-4 bg-green-100 rounded-lg">
        <Text className="text-green-800">✓ Tailwind is working!</Text>
      </View>
    </View>
  );
}
