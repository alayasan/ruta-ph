import { Stack } from "expo-router";
import { View } from "react-native";
import { ThemeProvider } from "../contexts/theme-context";
import "../global.scss";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <View style={{ flex: 1, width: "100%", maxWidth: 430 }}>
          <Stack>
            <Stack.Screen name="/" options={{ headerShown: false }} />
            <Stack.Screen name="/profile" options={{ headerShown: false }} />
            <Stack.Screen
              name="/search-results"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="/route-detail/[id]"
              options={{ headerShown: false }}
            />
          </Stack>
        </View>
      </View>
    </ThemeProvider>
  );
}
