import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";

export default function Home() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} className="bg-neutral-50">
      <Text className="text-2xl font-bold text-text-primary">Dashboard</Text>
      <View className="mt-4 gap-3">
        <Card>
          <CardTitle>Today's Diary</CardTitle>
          <CardDescription>Meals, water and activities</CardDescription>
        </Card>
        <Card>
          <CardTitle>Calorie & Macro Ring</CardTitle>
          <CardDescription>Daily progress overview</CardDescription>
        </Card>
        <Card>
          <CardTitle>Vitals</CardTitle>
          <CardDescription>Weight, BMI, Heart rate</CardDescription>
        </Card>
      </View>
    </ScrollView>
  );
}
