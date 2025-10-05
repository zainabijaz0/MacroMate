import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";

export default function Log() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} className="bg-neutral-50">
      <Text className="text-2xl font-bold text-text-primary">Log</Text>
      <View className="mt-4 gap-3">
        <Card>
          <CardTitle>Manual Meal</CardTitle>
          <CardDescription>Log macros and calories</CardDescription>
        </Card>
        <Card>
          <CardTitle>Snap Meal</CardTitle>
          <CardDescription>Use camera or gallery</CardDescription>
        </Card>
        <Card>
          <CardTitle>Log Water</CardTitle>
          <CardDescription>Stay hydrated</CardDescription>
        </Card>
      </View>
    </ScrollView>
  );
}
