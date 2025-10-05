import AsyncStorage from "@react-native-async-storage/async-storage";

export async function setItem<T>(key: string, value: T) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function getItem<T>(key: string): Promise<T | null> {
  const v = await AsyncStorage.getItem(key);
  return v ? (JSON.parse(v) as T) : null;
}
