import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";

export default function Progress() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} className="bg-neutral-50">
      <Text className="text-2xl font-bold text-text-primary">Progress</Text>
      <View className="mt-4 gap-3">
        <Card>
          <CardTitle>Trends</CardTitle>
          <CardDescription>Weight and body metrics</CardDescription>
        </Card>
        <Card>
          <CardTitle>Insights</CardTitle>
          <CardDescription>AI-driven recommendations</CardDescription>
        </Card>
      </View>
    </ScrollView>
  );
}
