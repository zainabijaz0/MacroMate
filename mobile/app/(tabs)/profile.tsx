import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";

export default function Profile() {
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }} className="bg-neutral-50">
      <Text className="text-2xl font-bold text-text-primary">Profile</Text>
      <View className="mt-4 gap-3">
        <Card>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Units, dietary and more</CardDescription>
        </Card>
        <Card>
          <CardTitle>Security & Privacy</CardTitle>
          <CardDescription>Manage data and access</CardDescription>
        </Card>
        <Card>
          <CardTitle>Subscription</CardTitle>
          <CardDescription>Plan and billing</CardDescription>
        </Card>
      </View>
    </ScrollView>
  );
}
