import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { setItem } from "../../src/utils/storage";
import { router } from "expo-router";

const FOODS = [
  "Chicken",
  "Beef",
  "Fish",
  "Tofu",
  "Rice",
  "Pasta",
  "Bread",
  "Eggs",
  "Milk",
  "Cheese",
  "Yogurt",
  "Beans",
  "Lentils",
  "Broccoli",
  "Spinach",
] as const;

export default function FoodPreferences() {
  const [likes, setLikes] = useState<string[]>([]);
  const [dislikes, setDislikes] = useState<string[]>([]);

  function toggle(list: "likes" | "dislikes", item: string) {
    if (list === "likes")
      setLikes((p) =>
        p.includes(item) ? p.filter((x) => x !== item) : [...p, item],
      );
    else
      setDislikes((p) =>
        p.includes(item) ? p.filter((x) => x !== item) : [...p, item],
      );
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Food Preferences
      </Text>
      <Text className="mt-1 text-text-secondary">
        Tell us foods you like or want to avoid
      </Text>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">
          Tap to Like
        </Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {FOODS.map((f) => (
            <Pressable
              key={f}
              onPress={() => toggle("likes", f)}
              className={
                likes.includes(f)
                  ? "px-3 py-2 rounded-full bg-secondary"
                  : "px-3 py-2 rounded-full bg-neutral-100"
              }
            >
              <Text
                className={
                  likes.includes(f) ? "text-white" : "text-text-secondary"
                }
              >
                {f}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Text className="text-base font-semibold text-text-primary">
          Tap to Dislike
        </Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {FOODS.map((f) => (
            <Pressable
              key={f}
              onPress={() => toggle("dislikes", f)}
              className={
                dislikes.includes(f)
                  ? "px-3 py-2 rounded-full bg-danger"
                  : "px-3 py-2 rounded-full bg-neutral-100"
              }
            >
              <Text
                className={
                  dislikes.includes(f) ? "text-white" : "text-text-secondary"
                }
              >
                {f}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View className="mt-6">
        <Button
          title="Continue"
          onPress={async () => {
            await setItem("onboarding.foodPreferences", { likes, dislikes });
            router.push("/onboarding/goals");
          }}
        />
      </View>
    </ScrollView>
  );
}
