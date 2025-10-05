import React from "react";
import { View, Text } from "react-native";
import { Card } from "../ui/Card";
import { Link } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

export function QuickAccess() {
  const items = [
    { href: "/quick-actions/snap-meal", label: "Snap Meal", icon: "camera" },
    {
      href: "/quick-actions/manual-meal",
      label: "Manual Meal",
      icon: "create",
    },
    { href: "/quick-actions/log-water", label: "Log Water", icon: "water" },
    { href: "/ai/meal-generator", label: "Meal Generator", icon: "restaurant" },
    {
      href: "/ai/workout-generator",
      label: "Workout Generator",
      icon: "barbell",
    },
    { href: "/ai/ai-insights", label: "AI Insights", icon: "sparkles" },
  ];
  return (
    <View className="flex-row flex-wrap gap-3">
      {items.map((it) => (
        <Link key={it.label} href={it.href} asChild>
          <Card className="w-[48%] items-center py-4 gap-2">
            <Ionicons name={it.icon as any} size={20} color="#2FA4FF" />
            <Text className="text-text-primary font-medium">{it.label}</Text>
          </Card>
        </Link>
      ))}
    </View>
  );
}
