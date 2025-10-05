import React, { useState } from "react";
import { View, Text, Image, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";
import * as ImagePicker from "expo-image-picker";

export default function SnapMeal() {
  const [uri, setUri] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  async function pick(fromCamera: boolean) {
    if (fromCamera) {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (permission.status !== "granted") return;
      const res = await ImagePicker.launchCameraAsync({
        quality: 0.7,
        base64: false,
      });
      if (!res.canceled) setUri(res.assets[0].uri);
    } else {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (perm.status !== "granted") return;
      const res = await ImagePicker.launchImageLibraryAsync({
        quality: 0.7,
        base64: false,
      });
      if (!res.canceled) setUri(res.assets[0].uri);
    }
    setResult(null);
  }

  async function analyze() {
    if (!uri) return;
    setResult("Grilled Chicken Salad • 420 kcal • P30 C35 F15");
    const Toast = (await import("react-native-toast-message")).default;
    Toast.show({ type: "success", text1: "Meal analyzed" });
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Snap Meal</Text>
      <Text className="mt-1 text-text-secondary">
        Use camera or gallery to log meals
      </Text>

      <View className="mt-4 flex-row gap-2">
        <Button title="Camera" onPress={() => pick(true)} />
        <Button
          title="Gallery"
          variant="secondary"
          onPress={() => pick(false)}
        />
      </View>

      {uri ? (
        <View className="mt-4">
          <Image
            source={{ uri }}
            style={{ width: "100%", height: 240, borderRadius: 12 }}
          />
          <View className="mt-3">
            <Button title="Analyze" onPress={analyze} />
          </View>
        </View>
      ) : null}

      {result ? (
        <View className="mt-4 p-4 bg-white rounded-xl border border-neutral-200">
          <Text className="text-base font-semibold text-text-primary">
            Detected
          </Text>
          <Text className="mt-1 text-text-secondary">{result}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}
