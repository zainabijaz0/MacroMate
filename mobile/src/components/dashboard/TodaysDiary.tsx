import React from "react";
import { View, Text } from "react-native";
import { Card, CardTitle, CardDescription } from "../ui/Card";

export function TodaysDiary() {
  const meals = [
    { name: "Breakfast", detail: "Oats & berries • 320 kcal" },
    { name: "Lunch", detail: "Chicken salad • 450 kcal" },
    { name: "Dinner", detail: "Salmon & rice • 600 kcal" },
  ];
  return (
    <Card>
      <CardTitle>Today's Diary</CardTitle>
      <CardDescription>Meals and calories</CardDescription>
      <View className="mt-3 gap-3">
        {meals.map((m) => (
          <View key={m.name} className="flex-row justify-between">
            <Text className="text-text-primary">{m.name}</Text>
            <Text className="text-text-secondary">{m.detail}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}
