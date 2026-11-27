import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

/**
 * Small persistent key/value adapter for app preferences and local keys.
 * Native builds use the OS-backed SecureStore. Web builds use origin-scoped
 * localStorage because expo-secure-store does not implement the web platform.
 */
export const keyValueStore = {
  async getItemAsync(key: string): Promise<string | null> {
    if (Platform.OS !== 'web') {
      return SecureStore.getItemAsync(key);
    }
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(key);
  },

  async setItemAsync(key: string, value: string): Promise<void> {
    if (Platform.OS !== 'web') {
      await SecureStore.setItemAsync(key, value);
      return;
    }
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, value);
  },

  async deleteItemAsync(key: string): Promise<void> {
    if (Platform.OS !== 'web') {
      await SecureStore.deleteItemAsync(key);
      return;
    }
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(key);
  },
};
