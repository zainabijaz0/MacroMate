import React from "react";
import { View, Text, ScrollView } from "react-native";
import { Button } from "../../src/components/ui/Button";
import { Card, CardTitle, CardDescription } from "../../src/components/ui/Card";
import { Link } from "expo-router";

export default function OnboardingWelcome() {
  return (
    <ScrollView
      contentContainerStyle={{ padding: 16 }}
      className="bg-neutral-50"
    >
      <View className="mt-6 mb-4">
        <Text className="text-3xl font-bold text-text-primary">
          Welcome to MacroMate! 🎉
        </Text>
        <Text className="mt-2 text-base text-text-secondary">
          Your AI-powered nutrition companion
        </Text>
        <Text className="mt-1 text-sm text-text-muted">
          Let's create a personalized plan that fits your lifestyle and helps
          you achieve your health goals.
        </Text>
      </View>

      <View className="mt-4">
        <Text className="text-lg font-semibold text-text-primary">
          What we'll personalize for you:
        </Text>
      </View>

      <View className="mt-3 gap-3">
        <Card>
          <CardTitle>Personalized Goals</CardTitle>
          <CardDescription>
            Custom calorie and macro targets based on your goals
          </CardDescription>
        </Card>
        <Card>
          <CardTitle>Smart Tracking</CardTitle>
          <CardDescription>
            Easy meal logging with AI-powered food recognition
          </CardDescription>
        </Card>
        <Card>
          <CardTitle>Health Insights</CardTitle>
          <CardDescription>
            Progress tracking and actionable health recommendations
          </CardDescription>
        </Card>
      </View>

      <Card className="mt-5">
        <Text className="text-base font-semibold text-text-primary">
          Quick Setup
        </Text>
        <Text className="mt-1 text-sm text-text-secondary">
          We'll ask you a few questions to create your perfect nutrition plan.
          This takes just 2-3 minutes.
        </Text>
        <View className="mt-3 flex-row gap-2">
          <View className="flex-1 bg-neutral-100 rounded-md p-2">
            <Text className="text-xs font-medium text-text-secondary">
              Your Goals
            </Text>
          </View>
          <View className="flex-1 bg-neutral-100 rounded-md p-2">
            <Text className="text-xs font-medium text-text-secondary">
              Body Metrics
            </Text>
          </View>
          <View className="flex-1 bg-neutral-100 rounded-md p-2">
            <Text className="text-xs font-medium text-text-secondary">
              Food Preferences
            </Text>
          </View>
        </View>
      </Card>

      <View className="mt-6">
        <Link href="/onboarding/activity-level" asChild>
          <Button title="Start Setup" accessibilityLabel="Start Setup" />
        </Link>
      </View>
    </ScrollView>
  );
}
