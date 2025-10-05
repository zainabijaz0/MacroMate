import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, TextInput } from "react-native";
import { Link } from "expo-router";

const LINKS = [
  { href: "/(tabs)/home", label: "Home" },
  { href: "/(tabs)/log", label: "Log" },
  { href: "/(tabs)/progress", label: "Progress" },
  { href: "/(tabs)/profile", label: "Profile" },
  { href: "/quick-actions/snap-meal", label: "Snap Meal" },
  { href: "/quick-actions/manual-meal", label: "Manual Meal" },
  { href: "/quick-actions/log-water", label: "Log Water" },
  { href: "/onboarding/welcome", label: "Onboarding: Welcome" },
  { href: "/ai/meal-generator", label: "AI: Meal Generator" },
  { href: "/ai/workout-generator", label: "AI: Workout Generator" },
  { href: "/ai/ai-insights", label: "AI: Insights" },
];

export default function Command() {
  const [q, setQ] = useState("");
  const results = useMemo(
    () => LINKS.filter((l) => l.label.toLowerCase().includes(q.toLowerCase())),
    [q],
  );

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Command</Text>
      <TextInput
        placeholder="Search…"
        value={q}
        onChangeText={setQ}
        className="mt-4 px-4 py-3 rounded-lg bg-white border border-neutral-200"
      />
      <View className="mt-4 gap-2">
        {results.map((r) => (
          <Link key={r.href} href={r.href}>
            <Text className="px-4 py-3 rounded-lg bg-white border border-neutral-200 text-text-primary">
              {r.label}
            </Text>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}
