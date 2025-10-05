import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useColorScheme } from "nativewind";

export default function Preferences() {
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [diet, setDiet] = useState("None");
  const { colorScheme, setColorScheme } = useColorScheme();
  const dark = colorScheme === "dark";

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50 dark:bg-neutral-900"
    >
      <Text className="text-2xl font-bold text-text-primary dark:text-white">
        Preferences
      </Text>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary dark:text-white">
          Units
        </Text>
        <View className="flex-row gap-2 mt-2">
          {(["metric", "imperial"] as const).map((u) => (
            <Text
              key={u}
              onPress={() => setUnits(u)}
              className={
                units === u
                  ? "px-4 py-2 rounded-full bg-primary text-white"
                  : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary dark:bg-neutral-800 dark:text-neutral-300"
              }
            >
              {u}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary dark:text-white">
          Diet
        </Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {["None", "Vegetarian", "Vegan", "Keto"].map((d) => (
            <Text
              key={d}
              onPress={() => setDiet(d)}
              className={
                diet === d
                  ? "px-4 py-2 rounded-full bg-secondary text-white"
                  : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary dark:bg-neutral-800 dark:text-neutral-300"
              }
            >
              {d}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary dark:text-white">
          Appearance
        </Text>
        <Pressable
          onPress={() => setColorScheme(dark ? "light" : "dark")}
          className="mt-2 px-4 py-3 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
        >
          <Text className="text-text-primary dark:text-white">
            Dark Mode: {dark ? "On" : "Off"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
