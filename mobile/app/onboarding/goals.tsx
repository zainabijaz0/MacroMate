import React, { useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { router } from "expo-router";
import { setItem } from "../../src/utils/storage";

const GOALS = ["Lose Weight", "Maintain", "Gain Muscle"] as const;

export default function Goals() {
  const [goal, setGoal] = useState<(typeof GOALS)[number] | null>(null);

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Your Goal</Text>
      <Text className="mt-1 text-text-secondary">
        What do you want to achieve?
      </Text>

      <View className="mt-5 flex-row flex-wrap gap-2">
        {GOALS.map((g) => (
          <Text
            key={g}
            onPress={() => setGoal(g)}
            className={
              goal === g
                ? "px-4 py-2 rounded-full bg-primary text-white"
                : "px-4 py-2 rounded-full bg-neutral-100 text-text-secondary"
            }
          >
            {g}
          </Text>
        ))}
      </View>

      <View className="mt-6">
        <Button
          title="Continue"
          disabled={!goal}
          onPress={async () => {
            if (!goal) return;
            await setItem("onboarding.goal", goal);
            router.push("/onboarding/notifications");
          }}
        />
      </View>
    </ScrollView>
  );
}
