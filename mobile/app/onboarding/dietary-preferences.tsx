import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { router } from "expo-router";
import { setItem } from "../../src/utils/storage";

const DIETS = [
  "None",
  "Vegetarian",
  "Vegan",
  "Keto",
  "Paleo",
  "Low-carb",
] as const;
const ALLERGENS = [
  "Dairy",
  "Eggs",
  "Fish",
  "Peanuts",
  "Tree nuts",
  "Soy",
  "Wheat",
  "Gluten",
] as const;

export default function DietaryPreferences() {
  const [diet, setDiet] = useState<(typeof DIETS)[number]>("None");
  const [allergies, setAllergies] = useState<string[]>([]);

  const toggleAllergy = (name: string) => {
    setAllergies((prev) =>
      prev.includes(name) ? prev.filter((a) => a !== name) : [...prev, name],
    );
  };

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Dietary Preferences
      </Text>
      <Text className="mt-1 text-text-secondary">
        We tailor recommendations based on your choices
      </Text>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">
          Diet Type
        </Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {DIETS.map((d) => (
            <Text
              key={d}
              onPress={() => setDiet(d)}
              className={
                diet === d
                  ? "px-4 py-2 rounded-full bg-primary text-white"
                  : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
              }
            >
              {d}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">
          Allergies
        </Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {ALLERGENS.map((a) => (
            <Pressable
              key={a}
              onPress={() => toggleAllergy(a)}
              className={
                allergies.includes(a)
                  ? "px-4 py-2 rounded-full bg-danger text-white"
                  : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
              }
            >
              <Text>{a}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Finish Setup"
          onPress={async () => {
            await setItem("onboarding.dietaryPreferences", { diet, allergies });
            router.push("/onboarding/food-preferences");
          }}
        />
      </View>
    </ScrollView>
  );
}
