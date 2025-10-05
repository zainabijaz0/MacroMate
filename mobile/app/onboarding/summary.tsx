import React, { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { getItem } from "../../src/utils/storage";
import { router } from "expo-router";

export default function Summary() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    (async () => {
      const basic = await getItem("onboarding.basicInfo");
      const body = await getItem("onboarding.bodyMetrics");
      const dietary = await getItem("onboarding.dietaryPreferences");
      const foods = await getItem("onboarding.foodPreferences");
      const goal = await getItem("onboarding.goal");
      const notifications = await getItem("onboarding.notifications");
      const health = await getItem("onboarding.healthIntegrations");
      setData({ basic, body, dietary, foods, goal, notifications, health });
    })();
  }, []);

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Summary</Text>
      <Text className="mt-1 text-text-secondary">Review your selections</Text>

      <View className="mt-4 bg-white rounded-xl p-4 border border-neutral-200">
        <Text className="text-text-primary">
          {JSON.stringify(data, null, 2)}
        </Text>
      </View>

      <View className="mt-6">
        <Button
          title="Complete"
          onPress={() => router.push("/onboarding/final-complete")}
        />
      </View>
    </ScrollView>
  );
}
