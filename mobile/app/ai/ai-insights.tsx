import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";

export default function AIInsights() {
  const tips = [
    {
      title: "Protein Timing",
      desc: "Spread protein across meals to improve recovery.",
    },
    {
      title: "Fiber Intake",
      desc: "Increase veggies to support satiety and gut health.",
    },
    {
      title: "Hydration",
      desc: "Aim for 2–3L water/day depending on activity.",
    },
  ];
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">AI Insights</Text>
      <Text className="mt-1 text-text-secondary">
        Personalized tips and recommendations
      </Text>

      <View className="mt-4 gap-3">
        {tips.map((t) => (
          <Card key={t.title}>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.desc}</CardDescription>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}
