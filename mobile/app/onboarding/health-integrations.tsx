import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { setItem } from "../../src/utils/storage";
import { router } from "expo-router";

export default function HealthIntegrations() {
  const [integrations, setIntegrations] = useState({
    AppleHealth: false,
    GoogleFit: false,
    Strava: false,
  });

  function toggle(key: keyof typeof integrations) {
    setIntegrations((r) => ({ ...r, [key]: !r[key] }));
  }

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Health Integrations
      </Text>
      <Text className="mt-1 text-text-secondary">
        Connect apps to enhance tracking
      </Text>

      {Object.entries(integrations).map(([k, v]) => (
        <Pressable
          key={k}
          onPress={() => toggle(k as any)}
          className="mt-3 px-4 py-3 rounded-lg bg-white border border-neutral-200 flex-row justify-between"
        >
          <Text className="text-text-primary">{k}</Text>
          <Text className="text-text-secondary">
            {v ? "Enabled" : "Disabled"}
          </Text>
        </Pressable>
      ))}

      <View className="mt-6">
        <Button
          title="Continue"
          onPress={async () => {
            await setItem("onboarding.healthIntegrations", integrations);
            router.push("/onboarding/summary");
          }}
        />
      </View>
    </ScrollView>
  );
}
