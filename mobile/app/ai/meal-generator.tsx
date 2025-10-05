import React, { useEffect, useMemo, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { getItem } from "../../src/utils/storage";
import Toast from "react-native-toast-message";

const BASE_MEALS = {
  None: [
    "Chicken & rice",
    "Beef & potatoes",
    "Salmon & quinoa",
    "Tofu stir-fry",
  ],
  Vegetarian: [
    "Tofu stir-fry",
    "Lentil curry",
    "Eggs & avocado toast",
    "Chickpea salad",
  ],
  Vegan: ["Tofu stir-fry", "Chickpea salad", "Lentil curry", "Vegan burrito"],
  Keto: [
    "Grilled chicken salad",
    "Salmon & greens",
    "Egg omelette",
    "Beef & veggies",
  ],
} as const;

function filterByAllergies(meals: string[], allergies: string[]) {
  const blocked = allergies.map((a) => a.toLowerCase());
  return meals.filter((m) => !blocked.some((b) => m.toLowerCase().includes(b)));
}

export default function MealGenerator() {
  const [diet, setDiet] = useState<keyof typeof BASE_MEALS>("None");
  const [allergies, setAllergies] = useState<string[]>([]);
  const [likes, setLikes] = useState<string[]>([]);
  const [plan, setPlan] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      const dietary = (await getItem<any>("onboarding.dietaryPreferences")) || {
        diet: "None",
        allergies: [],
      };
      const foods = (await getItem<any>("onboarding.foodPreferences")) || {
        likes: [],
        dislikes: [],
      };
      setDiet(dietary.diet);
      setAllergies(dietary.allergies || []);
      setLikes(foods.likes || []);
      generate(dietary.diet, dietary.allergies, foods.likes);
    })();
  }, []);

  function generate(
    d: keyof typeof BASE_MEALS,
    a: string[],
    likesInput: string[],
  ) {
    const base = filterByAllergies(BASE_MEALS[d], a);
    let out = [...base];
    // Boost liked items to the front
    if (likesInput.length) {
      out.sort((x, y) =>
        likesInput.some((l) => x.toLowerCase().includes(l.toLowerCase()))
          ? -1
          : 1,
      );
    }
    setPlan(out.slice(0, 4));
    Toast.show({ type: "success", text1: "Meal plan updated" });
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        AI Meal Generator
      </Text>
      <Text className="mt-1 text-text-secondary">
        Based on your dietary preferences
      </Text>

      <View className="mt-4 bg-white rounded-xl p-4 border border-neutral-200 gap-2">
        {plan.map((p, i) => (
          <Text key={i} className="text-text-primary">
            • {p}
          </Text>
        ))}
      </View>

      <View className="mt-6 flex-row gap-2">
        <Button
          title="Regenerate"
          onPress={() => generate(diet, allergies, likes)}
        />
      </View>
    </ScrollView>
  );
}
