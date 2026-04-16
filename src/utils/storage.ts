import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Generic AsyncStorage helpers.
 * redux-persist handles favorites automatically,
 * but these can be used for any other ad-hoc persistence needs.
 */

export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value === null) return null;
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('[storage] setItem failed:', e);
  }
}

export async function removeItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (e) {
    console.warn('[storage] removeItem failed:', e);
  }
}
