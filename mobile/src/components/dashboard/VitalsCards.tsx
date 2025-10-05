import React from "react";
import { View, Text } from "react-native";
import { Card } from "../ui/Card";

export function VitalsCards() {
  const items = [
    { label: "Weight", value: "70 kg" },
    { label: "BMI", value: "22.8" },
    { label: "Heart", value: "68 bpm" },
  ];
  return (
    <View className="flex-row flex-wrap gap-3">
      {items.map((it) => (
        <Card key={it.label} className="w-[48%]">
          <Text className="text-sm text-text-secondary">{it.label}</Text>
          <Text className="text-xl font-semibold text-text-primary">
            {it.value}
          </Text>
        </Card>
      ))}
    </View>
  );
}
