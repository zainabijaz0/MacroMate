import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { setItem } from "../../src/utils/storage";
import { router } from "expo-router";

export default function Notifications() {
  const [reminders, setReminders] = useState({
    meals: true,
    water: true,
    weighIn: false,
  });

  function toggle(key: keyof typeof reminders) {
    setReminders((r) => ({ ...r, [key]: !r[key] }));
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Notifications
      </Text>
      <Text className="mt-1 text-text-secondary">
        Stay on track with helpful reminders
      </Text>

      {Object.entries(reminders).map(([k, v]) => (
        <Pressable
          key={k}
          onPress={() => toggle(k as any)}
          className="mt-3 px-4 py-3 rounded-lg bg-white border border-neutral-200 flex-row justify-between"
        >
          <Text className="capitalize text-text-primary">{k}</Text>
          <Text className="text-text-secondary">{v ? "On" : "Off"}</Text>
        </Pressable>
      ))}

      <View className="mt-6">
        <Button
          title="Continue"
          onPress={async () => {
            await setItem("onboarding.notifications", reminders);
            router.push("/onboarding/health-integrations");
          }}
        />
      </View>
    </ScrollView>
  );
}
