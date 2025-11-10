# Dark Mode Implementation

This project implements dark mode support using NativeWind v4 with both system preference and manual user toggle functionality.

## Features

- ✅ **System Preference Support**: Automatically follows device's system appearance
- ✅ **Manual Theme Selection**: Users can choose between Light, Dark, or System mode
- ✅ **Persistent Theme**: Theme preference is saved and restored across app restarts
- ✅ **Smooth Transitions**: No flash of unstyled content on app launch
- ✅ **Type-Safe**: Fully typed with TypeScript

## Implementation Overview

### 1. Configuration

**Tailwind Config** (`tailwind.config.js`):
```javascript
darkMode: "class"  // Enables class-based dark mode
```

**Expo Config** (`app.json`):
```json
"userInterfaceStyle": "automatic"  // Allows system preference detection
```

### 2. Core Components

#### Theme Context (`contexts/theme-context.tsx`)
Manages theme state and persistence using:
- React Context API for global state
- `@react-native-async-storage/async-storage` for persistence
- NativeWind's `colorScheme` API for applying themes
- React Native's `useColorScheme` for system preference detection

#### Theme Toggle Component (`components/theme-toggle.tsx`)
A reusable UI component that displays three theme options:
- ☀️ Light Mode
- 🌙 Dark Mode
- 💻 System Mode

### 3. Usage

#### In Root Layout (`app/_layout.tsx`)
Wrap your app with the `ThemeProvider`:
```tsx
import { ThemeProvider } from "../contexts/theme-context";

export default function RootLayout() {
  return (
    <ThemeProvider>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

#### In Components
Use the `useTheme` hook to access theme state:
```tsx
import { useTheme } from "../contexts/theme-context";

function MyComponent() {
  const { themeMode, setThemeMode, effectiveTheme } = useTheme();
  // ...
}
```

#### Styling with Dark Mode
Use Tailwind's `dark:` prefix to apply dark mode styles:
```tsx
<View className="bg-white dark:bg-gray-900">
  <Text className="text-gray-900 dark:text-gray-100">
    This text adapts to the theme
  </Text>
</View>
```

## API Reference

### `useTheme()` Hook

Returns an object with:
- `themeMode`: Current theme setting (`"light"` | `"dark"` | `"system"`)
- `setThemeMode(mode)`: Function to change the theme
- `effectiveTheme`: The actual theme being applied (`"light"` | `"dark"`)

### `ThemeProvider` Component

Props:
- `children`: React nodes to be wrapped with theme context

## How It Works

1. **On App Launch**:
   - Theme preference is loaded from AsyncStorage
   - If "system" mode, device preference is detected
   - Theme is applied before rendering to prevent flash

2. **Theme Change**:
   - User selects a theme mode (light/dark/system)
   - Preference is saved to AsyncStorage
   - NativeWind's `colorScheme.set()` is called
   - All components with `dark:` classes automatically update

3. **System Mode**:
   - App listens to system theme changes
   - Automatically switches between light/dark
   - Works seamlessly across iOS, Android, and Web

## Dependencies

- `nativewind`: ^4.2.1 - Tailwind CSS for React Native
- `@react-native-async-storage/async-storage`: For persisting theme preference
- `expo`: Native system preference detection

## Testing

Run the app and:
1. Test the theme toggle on the Profile screen
2. Change device system preference (system mode should follow)
3. Close and reopen the app (preference should persist)
4. Try all three modes: Light, Dark, and System

## References

- [NativeWind Dark Mode Documentation](https://www.nativewind.dev/docs/core-concepts/dark-mode)
- [Expo Color Schemes Guide](https://docs.expo.dev/guides/color-schemes/)
- [NativeWind Theme Toggle Example](https://github.com/nativewind/theme-toggle)
