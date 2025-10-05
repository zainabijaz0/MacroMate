import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";

export default function Preferences() {
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [diet, setDiet] = useState("None");
  const [dark, setDark] = useState(false);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} className="bg-neutral-50">
      <Text className="text-2xl font-bold text-text-primary">Preferences</Text>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">Units</Text>
        <View className="flex-row gap-2 mt-2">
          {(["metric", "imperial"] as const).map((u) => (
            <Text key={u} onPress={() => setUnits(u)} className={units === u ? "px-4 py-2 rounded-full bg-primary text-white" : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"}>
              {u}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">Diet</Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {["None", "Vegetarian", "Vegan", "Keto"].map((d) => (
            <Text key={d} onPress={() => setDiet(d)} className={diet === d ? "px-4 py-2 rounded-full bg-secondary text-white" : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"}>
              {d}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">Appearance</Text>
        <Pressable onPress={() => setDark((x) => !x)} className="mt-2 px-4 py-3 rounded-lg bg-white border border-neutral-200">
          <Text className="text-text-primary">Dark Mode: {dark ? "On" : "Off"}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
