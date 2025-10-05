import React from "react";
import { View, Text } from "react-native";
import { Card } from "../ui/Card";
import { Link } from "expo-router";

export function QuickAccess() {
  const items = [
    { href: "/quick-actions/snap-meal", label: "Snap Meal" },
    { href: "/quick-actions/manual-meal", label: "Manual Meal" },
    { href: "/quick-actions/log-water", label: "Log Water" },
    { href: "/ai/workout-generator", label: "Workout Generator" },
    { href: "/ai/ai-insights", label: "AI Insights" },
  ];
  return (
    <View className="flex-row flex-wrap gap-3">
      {items.map((it) => (
        <Link key={it.label} href={it.href} asChild>
          <Card className="w-[48%] items-center py-4">
            <Text className="text-text-primary font-medium">{it.label}</Text>
          </Card>
        </Link>
      ))}
    </View>
  );
}
