import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";

const PARTS = ["Full Body", "Upper", "Lower", "Push", "Pull", "Core"] as const;

export default function WorkoutGenerator() {
  const [part, setPart] = useState<(typeof PARTS)[number]>("Full Body");
  const [duration, setDuration] = useState(30);
  const [plan, setPlan] = useState<string[] | null>(null);

  function generate() {
    const pool: Record<string, string[]> = {
      "Full Body": ["Squats", "Push-ups", "Rows", "Lunges", "Plank"],
      Upper: ["Push-ups", "Rows", "Shoulder Press", "Bicep Curls"],
      Lower: ["Squats", "Lunges", "Deadlifts", "Calf Raises"],
      Push: [
        "Bench Press",
        "Incline Push-ups",
        "Shoulder Press",
        "Triceps Dips",
      ],
      Pull: ["Rows", "Pull-ups", "Face Pulls", "Bicep Curls"],
      Core: ["Plank", "Sit-ups", "Russian Twists", "Leg Raises"],
    };
    const base = pool[part] || pool["Full Body"];
    const sets = Math.max(3, Math.floor(duration / 10));
    const out: string[] = [];
    for (let i = 0; i < sets; i++)
      out.push(`${base[i % base.length]} x 12 reps`);
    setPlan(out);
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Workout Generator
      </Text>
      <Text className="mt-1 text-text-secondary">
        AI-style routine based on your choices
      </Text>

      <View className="mt-4">
        <Text className="text-base font-semibold text-text-primary">Focus</Text>
        <View className="flex-row flex-wrap gap-2 mt-2">
          {PARTS.map((p) => (
            <Text
              key={p}
              onPress={() => setPart(p)}
              className={
                part === p
                  ? "px-4 py-2 rounded-full bg-primary text-white"
                  : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
              }
            >
              {p}
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-4">
        <Text className="text-base font-semibold text-text-primary">
          Duration
        </Text>
        <View className="flex-row gap-2 mt-2">
          {[20, 30, 40, 50].map((d) => (
            <Text
              key={d}
              onPress={() => setDuration(d)}
              className={
                duration === d
                  ? "px-4 py-2 rounded-full bg-secondary text-white"
                  : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
              }
            >
              {d} min
            </Text>
          ))}
        </View>
      </View>

      <View className="mt-6">
        <Button title="Generate" onPress={generate} />
      </View>

      {plan ? (
        <View className="mt-4 bg-white rounded-xl p-4 gap-2">
          {plan.map((line, i) => (
            <Text key={i} className="text-text-primary">
              {line}
            </Text>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}
