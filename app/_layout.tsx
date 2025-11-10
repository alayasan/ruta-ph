import { Stack } from "expo-router";
import { ThemeProvider } from "../contexts/theme-context";
import "../global.scss";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="/" options={{ headerShown: false }} />
        <Stack.Screen name="/profile" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
