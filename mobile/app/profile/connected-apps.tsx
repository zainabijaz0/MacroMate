import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";

export default function ConnectedApps() {
  const [apps, setApps] = useState({
    AppleHealth: false,
    GoogleFit: false,
    Strava: false,
  });

  const toggle = (k: keyof typeof apps) =>
    setApps((a) => ({ ...a, [k]: !a[k] }));

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">
        Connected Apps
      </Text>

      {Object.entries(apps).map(([k, v]) => (
        <Pressable
          key={k}
          onPress={() => toggle(k as any)}
          className="mt-3 px-4 py-3 rounded-lg bg-white border border-neutral-200 flex-row justify-between"
        >
          <Text className="text-text-primary">{k}</Text>
          <Text className="text-text-secondary">
            {v ? "Connected" : "Disconnected"}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
