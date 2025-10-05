import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { router } from "expo-router";
import { setItem } from "../../src/utils/storage";

const OPTIONS = [
  { key: "sedentary", title: "Sedentary", desc: "Little to no exercise" },
  { key: "light", title: "Lightly Active", desc: "1-3 days/week" },
  { key: "moderate", title: "Moderately Active", desc: "3-5 days/week" },
  { key: "very", title: "Very Active", desc: "6-7 days/week" },
];

export default function ActivityLevel() {
  const [value, setValue] = useState<string | null>(null);

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Activity Level
      </Text>
      <Text className="mt-1 text-text-secondary">
        Choose your typical weekly activity.
      </Text>

      <View className="mt-4 gap-3">
        {OPTIONS.map((o) => (
          <Pressable
            key={o.key}
            onPress={() => setValue(o.key)}
            className={
              value === o.key
                ? "rounded-xl border-2 border-primary bg-white p-4"
                : "rounded-xl border border-neutral-200 bg-white p-4"
            }
          >
            <Text className="text-base font-semibold text-text-primary">
              {o.title}
            </Text>
            <Text className="text-sm text-text-secondary">{o.desc}</Text>
          </Pressable>
        ))}
      </View>

      <View className="mt-6">
        <Button
          title="Continue"
          disabled={!value}
          onPress={async () => {
            if (!value) return;
            await setItem("onboarding.activityLevel", value);
            router.push("/onboarding/basic-info");
          }}
        />
      </View>
    </ScrollView>
  );
}
