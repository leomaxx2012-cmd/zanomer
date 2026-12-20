import { useSyncExternalStore } from 'react';
import { useWindowDimensions } from 'react-native';

// Use the same initial markup for the static export and browser hydration.
// React Native Web handles subsequent resizes through useWindowDimensions.
const initial = { width: 390, height: 844, fontScale: 1, scale: 1 };
const subscribe = () => () => {};
const browser = () => true;
const server = () => false;

export function useLayoutDimensions() {
  const viewport = useWindowDimensions();
  return useSyncExternalStore(subscribe, browser, server) ? viewport : initial;
}
