import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

function subscribe(onChange: () => void) {
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

export function useColorScheme() {
  // Static HTML uses a stable theme; the browser preference wins after hydration.
  return useSyncExternalStore(subscribe, Appearance.getColorScheme, () => 'light' as const);
}
