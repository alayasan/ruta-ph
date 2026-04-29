import { useEffect, useState } from 'react';
import { Platform, useColorScheme as useRNColorScheme } from 'react-native';

/**
 * Cross-platform color scheme hook.
 * On web: handles hydration to avoid SSR mismatch.
 * On native: direct access to system color scheme.
 */
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const colorScheme = useRNColorScheme();

  // Web needs hydration check for SSR safety
  if (Platform.OS === 'web' && !hasHydrated) {
    return 'light';
  }

  return colorScheme;
}
