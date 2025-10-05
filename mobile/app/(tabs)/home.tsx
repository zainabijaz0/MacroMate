import React from "react";
import { View, Text, ScrollView } from "react-native";
import { TodaysDiary } from "../../src/components/dashboard/TodaysDiary";
import { CalorieMacroRing } from "../../src/components/dashboard/CalorieMacroRing";
import { VitalsCards } from "../../src/components/dashboard/VitalsCards";
import { QuickAccess } from "../../src/components/dashboard/QuickAccess";

export default function Home() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} className="bg-neutral-50">
      <Text className="text-2xl font-bold text-text-primary">Dashboard</Text>
      <View className="mt-4 gap-3">
        <TodaysDiary />
        <View className="bg-white rounded-xl p-4">
          <Text className="text-base font-semibold text-text-primary">Calorie & Macro Ring</Text>
          <View className="mt-3">
            <CalorieMacroRing />
          </View>
        </View>
        <VitalsCards />
        <View className="mt-2">
          <Text className="text-base font-semibold text-text-primary mb-2">Quick Access</Text>
          <QuickAccess />
        </View>
      </View>
    </ScrollView>
  );
}
