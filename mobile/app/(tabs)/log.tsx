import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";
import { Link } from "expo-router";

export default function Log() {
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <Text className="text-2xl font-bold text-text-primary">Log</Text>
      <View className="mt-4 gap-3">
        <Link href="/quick-actions/add-weight" asChild>
          <Card>
            <CardTitle>Add Weight</CardTitle>
            <CardDescription>Track your weight</CardDescription>
          </Card>
        </Link>
        <Link href="/quick-actions/manual-meal" asChild>
          <Card>
            <CardTitle>Manual Meal</CardTitle>
            <CardDescription>Log macros and calories</CardDescription>
          </Card>
        </Link>
        <Link href="/quick-actions/snap-meal" asChild>
          <Card>
            <CardTitle>Snap Meal</CardTitle>
            <CardDescription>Use camera or gallery</CardDescription>
          </Card>
        </Link>
        <Link href="/quick-actions/log-water" asChild>
          <Card>
            <CardTitle>Log Water</CardTitle>
            <CardDescription>Stay hydrated</CardDescription>
          </Card>
        </Link>
      </View>
    </ScrollView>
  );
}
